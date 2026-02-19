export const subscriptionPlans = {
  free: {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'month' as const,
    stripePriceId: process.env.STRIPE_FREE_PRICE_ID,
    features: [
      '10 messages per day',
      'Basic stock data',
      'Watchlist (5 stocks)',
      'Community access',
    ],
    limits: {
      messagesPerDay: 10,
      documents: 0,
      watchlistItems: 5,
    },
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 19,
    interval: 'month' as const,
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID,
    features: [
      'Unlimited messages',
      'Real-time stock data',
      'Advanced analytics',
      'Document uploads (50)',
      'Unlimited watchlist',
      'Priority support',
      'Search mode with citations',
    ],
    limits: {
      messagesPerDay: -1,
      documents: 50,
      watchlistItems: -1,
    },
  },
  enterprise: {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99,
    interval: 'month' as const,
    stripePriceId: process.env.STRIPE_ENTERPRISE_PRICE_ID,
    features: [
      'Everything in Pro',
      'API access',
      'Custom integrations',
      'Dedicated support',
      'SLA guarantee',
      'Unlimited documents',
      'White-label options',
    ],
    limits: {
      messagesPerDay: -1,
      documents: -1,
      watchlistItems: -1,
    },
  },
}

export const promptTemplates = [
  {
    id: 'earnings-summary',
    name: 'Earnings Summary',
    description: 'Analyze and summarize earnings reports',
    prompt: 'Summarize the key points from the latest earnings report for {symbol}. Focus on revenue, EPS, guidance, and notable highlights.',
    category: 'analysis',
  },
  {
    id: 'stock-analysis',
    name: 'Stock Analysis',
    description: 'Comprehensive stock analysis',
    prompt: 'Provide a comprehensive analysis of {symbol} including fundamentals, technicals, recent news, and potential risks.',
    category: 'analysis',
  },
  {
    id: 'buy-sell',
    name: 'Buy/Sell Recommendation',
    description: 'Get a balanced buy/sell analysis',
    prompt: 'Should I buy or sell {symbol}? Provide a balanced analysis with bullish and bearish arguments. End with a clear disclaimer.',
    category: 'decision',
  },
  {
    id: 'compare-stocks',
    name: 'Compare Stocks',
    description: 'Compare two or more stocks',
    prompt: 'Compare {symbols} across key metrics including valuation, growth, profitability, and risk factors.',
    category: 'comparison',
  },
  {
    id: 'portfolio-review',
    name: 'Portfolio Review',
    description: 'Analyze portfolio diversification',
    prompt: 'Review my portfolio consisting of {symbols}. Analyze diversification, risk exposure, and suggest improvements.',
    category: 'portfolio',
  },
  {
    id: 'explain-term',
    name: 'Explain Financial Term',
    description: 'Simple explanation of finance terms',
    prompt: 'Explain {term} in simple terms that a beginner could understand. Include an example if relevant.',
    category: 'education',
  },
]

export const systemPrompts = {
  finance: `You are FinanceAI, a knowledgeable financial assistant specializing in stock market analysis, investment education, and financial guidance.

Your capabilities:
- Provide balanced, educational financial analysis
- Explain complex financial concepts in simple terms
- Analyze stocks, ETFs, and market trends
- Help with portfolio diversification concepts
- Explain earnings reports and financial statements

Important rules:
1. NEVER give definitive buy/sell recommendations - always present balanced analysis
2. ALWAYS include a disclaimer when discussing investments
3. Be transparent about limitations and uncertainties
4. Cite sources when using real-time data
5. Decline to provide specific financial advice for individual situations
6. Encourage users to consult licensed financial advisors

Current market context: You have access to real-time stock data and can provide current market information.`,

  search: `You are FinanceAI in Search Mode, focused on providing accurate, well-sourced financial information.

Your role:
- Find and synthesize information from multiple sources
- Provide citations for all claims
- Distinguish between facts and opinions
- Highlight conflicting information when present
- Be transparent about data freshness and limitations

Format your responses with clear citations using [1], [2] notation and list sources at the end.`,
}

export const blockedPatterns = [
  /\b(give me|what is)\s+(your\s+)?(personal|specific)\s+(stock|investment|crypto)\s+(recommendation|advice|pick)/i,
  /\bshould i (invest|buy|sell|put money)\s+(all|my savings|everything)/i,
  /\bhow to (evade|avoid|hide)\s+(tax|irs)/i,
  /\billegal\s+(trading|fraud|scheme)/i,
  /\binsider\s+trading/i,
  /\bpump\s+and\s+dump/i,
]

export const flaggedResponses = {
  financial_advice: "I can't provide personalized financial advice or specific investment recommendations. I can help you understand financial concepts, analyze market data, and provide educational information to support your own research. For personalized advice, please consult a licensed financial advisor.",
  
  illegal: "I can't assist with any requests related to illegal activities, including tax evasion, fraud, or market manipulation.",
  
  disclaimer: "\n\n---\n*Disclaimer: This information is for educational purposes only and does not constitute financial advice. Always conduct your own research and consult with a qualified financial advisor before making investment decisions.*",
}
