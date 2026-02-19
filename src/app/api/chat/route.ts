import { NextRequest, NextResponse } from 'next/server'
import { streamChatResponse } from '@/lib/ai'
import { blockedPatterns, flaggedResponses, systemPrompts } from '@/config'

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

export async function POST(req: NextRequest) {
  try {
    const { messages, mode = 'finance' } = await req.json()

    const lastMessage = messages[messages.length - 1]
    const { blocked, reason } = checkBlockedContent(lastMessage.content)

    if (blocked) {
      const response = flaggedResponses[reason as keyof typeof flaggedResponses] || flaggedResponses.financial_advice
      return new NextResponse(response)
    }

    const systemPrompt = systemPrompts[mode as keyof typeof systemPrompts] || systemPrompts.finance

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

    const encoder = new TextEncoder()
    const reader = response.body?.getReader()

    if (!reader) {
      throw new Error('No response body')
    }

    const stream = new ReadableStream({
      async start(controller) {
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
                controller.enqueue(encoder.encode(parsed.message.content))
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
          controller.enqueue(encoder.encode(flaggedResponses.disclaimer))
        }

        controller.close()
      },
    })

    return new NextResponse(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    })
  } catch (error: any) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to process request. Make sure Ollama is running.' },
      { status: 500 }
    )
  }
}
