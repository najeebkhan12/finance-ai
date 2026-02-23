Here’s a stronger, more skill-focused version of your description that highlights LLM, AI integration, and engineering depth:

---

**FinanceAI – Advanced AI-Powered Financial Assistant (LLM + Local Inference)**

A production-grade AI finance assistant built with Next.js 14, powered by locally hosted LLMs via Ollama, designed for privacy-first, low-latency intelligent financial interactions.

Key highlights:

* **LLM Integration (Local + Streaming):** Implemented real-time conversational AI using locally deployed models (Ollama), with token-level streaming for responsive chat UX.
* **AI-Oriented Architecture:** Designed modular pipelines for prompt orchestration, context handling, and dynamic response generation tailored to financial queries.
* **Real-Time Financial Data Integration:** Combined live stock market data with LLM reasoning to deliver context-aware insights and analysis.
* **Advanced UI/UX:** Built a high-performance, Claude/Perplexity-inspired interface with streaming responses, chat history, and seamless user interaction.
* **Privacy-First AI Deployment:** Leveraged on-device/local inference to eliminate dependency on external APIs, ensuring data security and cost efficiency.


## Features

### Core Features
- **Premium Chat UI** - Streaming responses, chat history, responsive design
- **Dual Modes** - Finance mode for educational content, Search mode with citations
- **Real-time Stock Data** - Live quotes, market movers, and stock search (Alpha Vantage)
- **Watchlist** - Track your favorite stocks with real-time updates
- **Financial Calendar** - Earnings, IPOs, dividends, and economic events
- **Community** - Text channels and live video streaming for hosts
- **Knowledge Base (RAG)** - Upload documents for context-aware responses

### User Features
- **Authentication** - Supabase auth with Google/GitHub OAuth
- **Subscriptions** - Stripe-powered free/pro/enterprise tiers
- **Settings** - Profile, appearance, notifications, security

### Admin Features
- Dashboard with user/analytics overview
- User management
- Document management
- Prompt template management

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives
- **AI**: Ollama (local LLM) with streaming
- **Database**: Supabase (PostgreSQL + Auth + Vector)
- **Payments**: Stripe
- **Stock Data**: Alpha Vantage API
- **State**: Zustand

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Ollama (for local LLM)
- Supabase account
- Alpha Vantage API key
- Stripe account (for payments)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd finance-ai
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment variables:
```bash
cp .env.example .env.local
```

4. Configure your environment variables:
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=FinanceAI

# Supabase
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Stripe
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx

# Alpha Vantage
ALPHA_VANTAGE_API_KEY=your_api_key

# Ollama
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.2
```

5. Set up Supabase:
   - Create a new project at [supabase.com](https://supabase.com)
   - Run the SQL schema in `supabase/schema.sql`
   - Enable Google/GitHub OAuth in Authentication settings

6. Start Ollama:
```bash
ollama pull llama3.2
ollama serve
```

7. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth pages (login, signup)
│   ├── (dashboard)/       # Protected dashboard pages
│   ├── api/               # API routes
│   └── layout.tsx         # Root layout
├── components/
│   ├── ui/                # Base UI components
│   ├── chat/              # Chat components
│   ├── stocks/            # Stock/finance components
│   ├── layout/            # Layout components
│   ├── admin/             # Admin panel components
│   └── community/         # Community components
├── lib/
│   ├── api/               # External API integrations
│   ├── ai/                # AI/LLM integration
│   ├── stores/            # Zustand stores
│   ├── supabase/          # Supabase clients
│   └── utils/             # Utility functions
├── config/                # App configuration
└── types/                 # TypeScript types
```

## API Routes

- `POST /api/chat` - Chat with AI (streaming)
- `GET /api/stocks` - Stock data (quote, search, intraday, daily)
- `GET /api/market` - Market data (movers, calendar)
- `POST /api/stripe/checkout` - Create Stripe checkout session
- `POST /api/webhooks/stripe` - Stripe webhook handler
- `GET /api/auth/callback` - OAuth callback

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Environment Variables for Production

Make sure to set all environment variables in your Vercel dashboard. Use production keys for Stripe and Supabase.

## Subscription Plans

| Feature | Free | Pro ($19/mo) | Enterprise ($99/mo) |
|---------|------|--------------|---------------------|
| Messages/day | 10 | Unlimited | Unlimited |
| Stock Data | Basic | Real-time | Real-time |
| Watchlist | 5 stocks | Unlimited | Unlimited |
| Documents | 0 | 50 | Unlimited |
| Search Mode | No | Yes | Yes |
| API Access | No | No | Yes |
| Priority Support | No | Yes | Yes |

## Safety & Compliance

- Automatic disclaimers on investment-related queries
- Content filtering for inappropriate requests
- No personalized financial advice
- Clear distinction between educational content and recommendations

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License - see LICENSE file for details
