import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  CreditCard,
  Moon,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Upload,
} from 'lucide-react'

const sampleInput = `03/02 NETFLIX.COM 15.49
03/03 HULU 11.99
03/04 FIGMA 15.00
03/07 SPOTIFY 10.99
03/08 MCDONALDS 12.47
03/11 ADOBE CREATIVE CLOUD 22.99
03/15 DISNEYPLUS 13.99
03/16 EQUINOX 89.00
03/18 CHATGPT SUBSCRIPTION 20.00
03/24 NETFLIX.COM 15.49`

const sampleResults = [
  {
    merchant: 'Equinox',
    amount: '$89.00',
    frequency: 'Monthly',
    category: 'Health',
    ghostScore: 82,
    difficulty: 4,
    reason: 'High monthly cost with low visible overlap across the last 30 days.',
    action: 'Pause online in account settings or request a membership freeze via support.',
  },
  {
    merchant: 'Adobe Creative Cloud',
    amount: '$22.99',
    frequency: 'Monthly',
    category: 'Productivity',
    ghostScore: 71,
    difficulty: 3,
    reason: 'Recurring creative tooling spend with no companion usage signal in pasted data.',
    action: 'Open plan settings, choose Manage Plan, then Cancel Plan before renewal.',
  },
  {
    merchant: 'Hulu',
    amount: '$11.99',
    frequency: 'Monthly',
    category: 'Entertainment',
    ghostScore: 78,
    difficulty: 2,
    reason: 'Entertainment stack overlap detected with Netflix and Disney+.',
    action: 'Visit your account page and select Cancel under subscription details.',
    redundant: true,
  },
  {
    merchant: 'Netflix',
    amount: '$15.49',
    frequency: 'Monthly',
    category: 'Entertainment',
    ghostScore: 32,
    difficulty: 2,
    reason: 'Recurring and active, but lower ghost risk than overlapping services.',
    action: 'Manage your plan from the billing tab if you want to downgrade instead.',
  },
]

const metrics = [
  { label: 'Detected monthly burn', value: '$139.47', hint: '4 recurring charges found' },
  { label: 'Ghost likelihood avg.', value: '66%', hint: '1 redundant service flagged' },
  { label: 'Time to action', value: '< 2 min', hint: 'Guided cancellation prompts' },
]

const cancelPlaybook = {
  Equinox: {
    link: 'equinox.com',
    body: 'Hi Equinox team, please help me pause or cancel my membership before the next renewal.',
  },
  'Adobe Creative Cloud': {
    link: 'account.adobe.com/plans',
    body: 'I would like to cancel my Creative Cloud plan before the next billing cycle.',
  },
  Hulu: {
    link: 'hulu.com/account',
    body: 'Please confirm the cancellation of my Hulu subscription effective immediately.',
  },
  Netflix: {
    link: 'netflix.com/cancelplan',
    body: 'Please confirm my plan cancellation before the next renewal date.',
  },
}

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [rawText, setRawText] = useState(sampleInput)
  const [results, setResults] = useState(sampleResults)
  const [activeCard, setActiveCard] = useState(sampleResults[2])

  const totalBurn = useMemo(
    () => results.reduce((sum, item) => sum + Number(item.amount.replace('$', '')), 0).toFixed(2),
    [results],
  )

  const shell = darkMode
    ? 'bg-slate-950 text-slate-100'
    : 'bg-slate-100 text-slate-900'

  const panel = darkMode
    ? 'border-white/10 bg-white/5'
    : 'border-slate-200 bg-white'

  const muted = darkMode ? 'text-slate-400' : 'text-slate-500'

  const handleAnalyze = () => {
    setResults(sampleResults)
    setActiveCard(sampleResults[0])
  }

  return (
    <div className={shell}>
      <div className="mx-auto min-h-screen max-w-7xl px-6 py-6 md:px-10 lg:px-12">
        <header className={`mb-10 flex items-center justify-between rounded-full border px-4 py-3 backdrop-blur-lg ${panel}`}>

          <div className="flex items-center gap-3">
            <div className="rounded-full bg-emerald-400/15 p-2 text-emerald-300">
              <BrainCircuit className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Ghost Subscription Killer</p>
              <p className={`text-xs ${muted}`}>AI auditor for forgotten recurring spend</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setDarkMode((value) => !value)}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm ${panel}`}
          >
            {darkMode ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {darkMode ? 'Light' : 'Dark'}
          </button>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className={`rounded-[32px] border p-8 shadow-glow ${panel}`}>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Zero-friction subscription audit
            </div>
            <h1 className="mt-6 max-w-2xl text-4xl font-semibold tracking-tight md:text-6xl">
              Find hidden subscriptions before they drain your monthly cash flow.
            </h1>
            <p className={`mt-5 max-w-2xl text-base leading-7 ${muted}`}>
              Paste raw bank activity, detect recurring merchants, flag redundant services, and get a clean
              cancellation plan in one pass.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#audit" className="rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950">
                Start audit
              </a>
              <button type="button" className={`rounded-full border px-5 py-3 text-sm font-semibold ${panel}`}>
                View sample output
              </button>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {metrics.map((item) => (
                <div key={item.label} className={`rounded-2xl border p-4 ${panel}`}>
                  <p className={`text-xs uppercase tracking-[0.18em] ${muted}`}>{item.label}</p>
                  <p className="mt-3 text-2xl font-semibold">{item.value}</p>
                  <p className={`mt-2 text-sm ${muted}`}>{item.hint}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={`rounded-[32px] border p-6 shadow-glow ${panel}`}>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-sky-400/15 p-3 text-sky-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold">Trust layer</p>
                <p className={`text-sm ${muted}`}>Processed for analysis, not stored permanently.</p>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {[
                'Built for trial hoppers and busy professionals.',
                'Gemini 1.5 Flash parses messy transaction strings into JSON.',
                'Supabase-ready session model for temporary audit history.',
              ].map((item) => (
                <div key={item} className={`flex items-start gap-3 rounded-2xl border p-4 ${panel}`}>
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-300" />
                  <p className={`text-sm ${muted}`}>{item}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-3xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm text-amber-200">
              Portfolio note: the current prototype uses a realistic mock response so the UX is demo-ready before
              wiring live APIs.
            </div>
          </div>
        </section>

        <section id="audit" className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className={`rounded-[32px] border p-6 shadow-glow ${panel}`}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">Data intake</p>
                <p className={`mt-1 text-sm ${muted}`}>Paste transactions or stage a CSV upload flow.</p>
              </div>
              <button type="button" className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm ${panel}`}>
                <Upload className="h-4 w-4" />
                Upload CSV
              </button>
            </div>
            <textarea
              value={rawText}
              onChange={(event) => setRawText(event.target.value)}
              className={`mt-5 h-72 w-full rounded-3xl border px-4 py-4 text-sm outline-none ${panel} ${muted}`}
              spellCheck="false"
            />
            <div className="mt-4 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-cyan-200">
              Privacy: transaction text is only used to generate this audit session and should not be retained after
              review.
            </div>
            <button
              type="button"
              onClick={handleAnalyze}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-5 py-4 text-sm font-semibold text-slate-950"
            >
              Run AI audit
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-6">
            <div className={`rounded-[32px] border p-6 shadow-glow ${panel}`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className={`text-sm ${muted}`}>Total monthly burn</p>
                  <p className="mt-2 text-5xl font-semibold">${totalBurn}</p>
                </div>
                <div className="rounded-3xl bg-rose-400/10 px-4 py-3 text-right text-rose-200">
                  <p className="text-xs uppercase tracking-[0.2em]">Ghost risk</p>
                  <p className="mt-1 text-2xl font-semibold">High</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              {results.map((item) => (
                <button
                  key={item.merchant}
                  type="button"
                  onClick={() => setActiveCard(item)}
                  className={`rounded-[28px] border p-5 text-left transition hover:-translate-y-0.5 ${panel}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-lg font-semibold">{item.merchant}</p>
                        {item.redundant ? (
                          <span className="rounded-full bg-amber-400/15 px-2 py-1 text-xs font-medium text-amber-300">
                            Redundant
                          </span>
                        ) : null}
                      </div>
                      <p className={`mt-1 text-sm ${muted}`}>{item.category}</p>
                    </div>
                    <ChevronRight className={`h-5 w-5 ${muted}`} />
                  </div>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <Stat icon={CreditCard} label="Amount" value={item.amount} muted={muted} />
                    <Stat icon={CircleDollarSign} label="Frequency" value={item.frequency} muted={muted} />
                    <Stat icon={AlertTriangle} label="Ghost score" value={`${item.ghostScore}/100`} muted={muted} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className={`rounded-[32px] border p-6 shadow-glow ${panel}`}>
            <p className="text-sm font-semibold">Gemini system prompt</p>
            <div className={`mt-4 rounded-3xl border p-5 text-sm leading-7 ${panel} ${muted}`}>
              You are a senior financial auditor. Analyze the following raw transaction data. Identify only the
              recurring subscriptions. Return a JSON array with merchant_name, amount, category, frequency, and
              cancel_difficulty. If two services do the same thing, flag one as redundant.
            </div>
          </div>

          <div className={`rounded-[32px] border p-6 shadow-glow ${panel}`}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">One-click cancel guide</p>
                <p className={`mt-1 text-sm ${muted}`}>Actionable next step for the selected subscription.</p>
              </div>
              <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                {activeCard?.merchant}
              </div>
            </div>
            {activeCard ? (
              <div className="mt-5 grid gap-4 md:grid-cols-[1fr_0.9fr]">
                <div className={`rounded-3xl border p-5 ${panel}`}>
                  <p className="text-sm font-semibold">Why it was flagged</p>
                  <p className={`mt-3 text-sm leading-7 ${muted}`}>{activeCard.reason}</p>
                  <div className="mt-5 inline-flex rounded-full bg-rose-400/10 px-3 py-1 text-xs font-medium text-rose-200">
                    Cancel difficulty: {activeCard.difficulty}/5
                  </div>
                </div>
                <div className={`rounded-3xl border p-5 ${panel}`}>
                  <p className="text-sm font-semibold">Suggested route</p>
                  <p className={`mt-3 text-sm ${muted}`}>{cancelPlaybook[activeCard.merchant].link}</p>
                  <p className={`mt-4 text-sm leading-7 ${muted}`}>{activeCard.action}</p>
                  <div className={`mt-4 rounded-2xl border p-4 text-sm ${panel} ${muted}`}>
                    {cancelPlaybook[activeCard.merchant].body}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  )
}

function Stat({ icon: Icon, label, value, muted }) {
  return (
    <div className="rounded-2xl bg-black/10 p-3">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-400">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <p className={`mt-2 text-sm font-semibold ${muted}`}>{value}</p>
    </div>
  )
}

export default App
