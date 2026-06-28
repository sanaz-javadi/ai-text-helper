# AI Text Helper

A production-quality AI text transformation SaaS app built with Next.js 15, TypeScript, and TailwindCSS. Transform any text in seconds — summarize, rewrite, simplify, or translate using a free AI backend.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-06B6D4?logo=tailwindcss)
![Groq](https://img.shields.io/badge/Groq-Free_Tier-orange)

## Features

- **8 text actions** — Summarize, Formalize, Simplify, Improve, EN↔FA, EN↔DE
- **RTL support** — Persian output renders right-to-left automatically
- **History panel** — Last 20 transformations saved in localStorage
- **Dark / light mode** — System-aware with manual toggle
- **Rate limiting** — 20 requests/minute per client (in-memory)
- **Keyboard shortcut** — `⌘↵` to transform
- **Copy to clipboard** — One-click copy on output
- **Free AI** — Powered by Groq (Llama 3.3 70B), no billing required

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 App Router |
| Language | TypeScript (strict) |
| Styling | TailwindCSS + custom brand tokens |
| Animation | Framer Motion |
| AI Backend | Groq SDK (`llama-3.3-70b-versatile`) |
| Notifications | react-hot-toast |
| Icons | lucide-react |
| Theme | next-themes |

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo-url>
cd ai-text-helper
npm install
```

### 2. Get a free Groq API key

1. Go to [console.groq.com](https://console.groq.com)
2. Sign in with Google or GitHub (no credit card needed)
3. Click **API Keys** → **Create API Key**
4. Copy the key (starts with `gsk_...`)

### 3. Set up environment

Create a `.env.local` file in the project root:

```env
GROQ_API_KEY=gsk_your_key_here
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
ai-text-helper/
├── app/
│   ├── actions/
│   │   └── transform.ts      # Server action — AI call + rate limiting
│   ├── layout.tsx
│   └── page.tsx              # Main page with state management
├── components/
│   ├── ActionButtons.tsx     # Transform action selector
│   ├── Header.tsx            # Top nav with theme toggle
│   ├── HistoryPanel.tsx      # Slide-in history sidebar
│   ├── OutputPanel.tsx       # Result display with skeleton + copy
│   ├── TextInput.tsx         # Input textarea with char count
│   └── ThemeProvider.tsx
├── hooks/
│   └── useHistory.ts         # localStorage history (max 20 items)
├── lib/
│   ├── openai.ts             # AI client config (Groq)
│   ├── prompts.ts            # System + user prompts per action
│   └── utils.ts              # cn(), ACTION_CONFIGS, constants
└── types/
    └── index.ts              # Action, TransformResult, HistoryItem
```

## Available Actions

| Action | Description |
|---|---|
| Summarize | Condense text into key points |
| Formalize | Rewrite in professional tone |
| Simplify | Make easier to understand |
| Improve | Enhance writing quality |
| EN → FA | English to Persian |
| FA → EN | Persian to English |
| EN → DE | English to German |
| DE → EN | German to English |

## Configuration

| Constant | Default | Location |
|---|---|---|
| `MIN_TEXT_LENGTH` | 10 chars | `lib/utils.ts` |
| `MAX_TEXT_LENGTH` | 5000 chars | `lib/utils.ts` |
| `MAX_HISTORY_ITEMS` | 20 | `lib/utils.ts` |
| `MAX_TOKENS` | 1500 | `lib/openai.ts` |
| `RATE_LIMIT` | 20 req/min | `app/actions/transform.ts` |

## Switching AI Providers

The AI client is isolated in `lib/openai.ts`. To swap providers, update that file and the API call in `app/actions/transform.ts`.

| Provider | Free Tier | Key prefix |
|---|---|---|
| **Groq** (current) | 30 RPM, no card | `gsk_...` |
| Anthropic Claude | $5 credit on signup | `sk-ant-...` |
| Google Gemini | 15 RPM (project-dependent) | `AIza...` |

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```
