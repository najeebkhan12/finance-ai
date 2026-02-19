import { systemPrompts, blockedPatterns, flaggedResponses } from '@/config'

const modelName = process.env.OLLAMA_MODEL || 'qwen3-vl:2b'
const ollamaBaseUrl = process.env.OLLAMA_BASE_URL || 'http://localhost:11434'

function checkBlockedContent(message: string): { blocked: boolean; reason?: string } {
  for (const pattern of blockedPatterns) {
    if (pattern.test(message)) {
      return { blocked: true, reason: 'financial_advice' }
    }
  }
  return { blocked: false }
}

interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export async function generateChatResponse(
  messages: ChatMessage[],
  mode: 'finance' | 'search' = 'finance'
) {
  const lastMessage = messages[messages.length - 1]
  const { blocked, reason } = checkBlockedContent(lastMessage.content)
  
  if (blocked) {
    return {
      content: flaggedResponses[reason as keyof typeof flaggedResponses] || flaggedResponses.financial_advice,
      blocked: true,
    }
  }

  const systemPrompt = systemPrompts[mode]
  
  const response = await fetch(`${ollamaBaseUrl}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: modelName,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      stream: false,
    }),
  })

  if (!response.ok) {
    throw new Error(`Ollama API error: ${response.status}`)
  }

  const data = await response.json()
  let result = data.message?.content || ''

  if (mode === 'finance' && (
    lastMessage.content.toLowerCase().includes('buy') ||
    lastMessage.content.toLowerCase().includes('sell') ||
    lastMessage.content.toLowerCase().includes('invest') ||
    lastMessage.content.toLowerCase().includes('stock')
  )) {
    result += flaggedResponses.disclaimer
  }

  return { content: result, blocked: false }
}

export async function* streamChatResponse(
  messages: ChatMessage[],
  mode: 'finance' | 'search' = 'finance'
): AsyncGenerator<string> {
  const lastMessage = messages[messages.length - 1]
  const { blocked, reason } = checkBlockedContent(lastMessage.content)
  
  if (blocked) {
    yield flaggedResponses[reason as keyof typeof flaggedResponses] || flaggedResponses.financial_advice
    return
  }

  const systemPrompt = systemPrompts[mode]
  
  const response = await fetch(`${ollamaBaseUrl}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: modelName,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      stream: true,
    }),
  })

  if (!response.ok) {
    throw new Error(`Ollama API error: ${response.status}`)
  }

  const reader = response.body?.getReader()
  if (!reader) throw new Error('No response body')

  const decoder = new TextDecoder()
  
  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    const chunk = decoder.decode(value, { stream: true })
    const lines = chunk.split('\n').filter(line => line.trim())

    for (const line of lines) {
      try {
        const parsed = JSON.parse(line)
        if (parsed.message?.content) {
          yield parsed.message.content
        }
      } catch {
        // Skip invalid JSON
      }
    }
  }

  if (mode === 'finance' && (
    lastMessage.content.toLowerCase().includes('buy') ||
    lastMessage.content.toLowerCase().includes('sell') ||
    lastMessage.content.toLowerCase().includes('invest') ||
    lastMessage.content.toLowerCase().includes('stock')
  )) {
    yield flaggedResponses.disclaimer
  }
}

export async function generateEmbedding(text: string): Promise<number[]> {
  const response = await fetch(`${ollamaBaseUrl}/api/embeddings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'nomic-embed-text',
      prompt: text,
    }),
  })

  if (!response.ok) {
    throw new Error(`Ollama embedding error: ${response.status}`)
  }

  const data = await response.json()
  return data.embedding || []
}
