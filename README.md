# FutureYou

AI-powered web app that simulates the long-term consequences of personal decisions. Enter any decision or habit, and the AI generates realistic dual-path projections at 6 months, 2 years, and 5 years.

## Features

- **Dual Path Simulation** -- Side-by-side comparison of continuing current behavior vs. making the change
- **Timeline Projections** -- Realistic analysis at 6 months, 2 years, and 5 years
- **Impact Scoring** -- Quantified impact scores from -100 to +100 at each time point
- **Compounding Effects** -- Visual indicators showing how effects compound over time
- **Second-Order Effects** -- Hidden consequences most people miss
- **Opportunity Cost Analysis** -- What you're giving up by not changing
- **Actionable First Steps** -- Concrete actions you can take today, with difficulty ratings
- **Saved History** -- Save and revisit past simulations
- **Free Tier** -- 3 free simulations per week, no sign-up required

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **AI**: OpenAI GPT-4o
- **Storage**: localStorage (client-side only)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- An OpenAI API key (get one at [platform.openai.com](https://platform.openai.com))

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Setup

1. Navigate to **Settings** or the **Simulate** page
2. Enter your OpenAI API key (stored locally in your browser, never sent to any server)
3. Start simulating decisions

### Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
  app/                    # Next.js App Router pages
    api/simulate/         # OpenAI API proxy route
    simulate/             # Decision input page
    results/              # Dual-path results display
    history/              # Saved simulations
    pricing/              # Free vs Premium tiers
    settings/             # API key management
  components/
    landing/              # Hero, HowItWorks, ExampleSimulation, CTA
    simulation/           # DecisionInput, CategoryPicker, SimulationLoading
    results/              # DualPathView, PathCard, Timeline, ProgressBar, etc.
    pricing/              # PricingCard
    shared/               # Button, Card, Badge, Modal
    layout/               # Header, Footer
    icons/                # Logo
  hooks/                  # useLocalStorage, useApiKey, useUsageTracker, etc.
  lib/                    # Types, constants, utilities, prompt engineering
  context/                # SimulationContext (React Context)
```

## Design

- Dark mode with deep navy background
- Muted teal accent color
- Minimalist, premium SaaS aesthetic
- Smooth Framer Motion animations
- Fully responsive (mobile tab switching, vertical timeline)

## License

MIT
