"use client"

import { useState } from "react"

const CAT_COLORS: Record<string, { bg: string; text: string; tag: string }> = {
  "AI & Software": { bg: "#E6F1FB", text: "#0C447C", tag: "#185FA5" },
  "HealthTech & BioTech": { bg: "#E1F5EE", text: "#085041", tag: "#0F6E56" },
  "FinTech & Crypto": { bg: "#FAEEDA", text: "#633806", tag: "#854F0B" },
  "Climate & Sustainability": { bg: "#EAF3DE", text: "#27500A", tag: "#3B6D11" },
  "Deep Tech & Hardware": { bg: "#EEEDFE", text: "#3C3489", tag: "#533AB7" },
  "Emerging Markets": { bg: "#FAECE7", text: "#712B13", tag: "#993C1D" },
  "Other / Services": { bg: "#F1EFE8", text: "#444441", tag: "#5F5E5A" },
}

const scoreColor = (s: number) =>
  s >= 9 ? "#1D9E75" : s >= 7 ? "#185FA5" : s >= 5 ? "#BA7517" : "#993C1D"
const scoreBg = (s: number) =>
  s >= 9 ? "#E1F5EE" : s >= 7 ? "#E6F1FB" : s >= 5 ? "#FAEEDA" : "#FAECE7"

interface StartupData {
  company: string
  founder: string
  cat: string
  score: number
  desc: string
}

const data: StartupData[] = [
  {
    company: "Arenify",
    founder: "Josh Sherry",
    cat: "AI & Software",
    score: 10,
    desc: "In the Global Sales Arena, you're not just competing with the person next to you—you're up against talent from every industry, every market, every corner of the world. The winners are the ones who can prove their impact instantly. That's why portable, verifiable achievement badges matter: they move with you from job to job, acting as undeniable proof of your success. No fluff. No inflated claims. Just real performance that travels—fueling your momentum and helping you stand out in the fiercest arena on the planet.",
  },
  {
    company: "Cancer Combination Therapies AI",
    founder: "Kerstin Papenfuss",
    cat: "HealthTech & BioTech",
    score: 10,
    desc: "World model predicting clinical trial outcomes at 90%+ accuracy to design novel cancer combination therapies. If real, one of the most important startups here.",
  },
  {
    company: "Wyrde AI",
    founder: "João Dias-Ferreira",
    cat: "AI & Software",
    score: 9,
    desc: "Fuses EEG/biometric signals with multimodal AI to build agents that understand human cognitive state and interrupt at the right moment. Genuinely novel HCI architecture.",
  },
  {
    company: "Dots for",
    founder: "Carlos Oba",
    cat: "Emerging Markets",
    score: 9,
    desc: "Voice AI for hyper-local African languages via offline Digital Hubs, enabling finance & work for 1B off-grid people. Highly original infrastructure play.",
  },
  {
    company: "HQ Science (MedTech)",
    founder: "Alex Diatlov",
    cat: "HealthTech & BioTech",
    score: 9,
    desc: "Molecular diagnostics in hours vs 4–6 weeks, at half the cost, across breast cancer & sepsis. NHS partnerships confirmed. Potentially transformative.",
  },
  {
    company: "Nextgen Magnets",
    founder: "Thomas Chepucavage",
    cat: "Deep Tech & Hardware",
    score: 9,
    desc: "High-performance rare-earth-free magnetic materials. Critical supply chain independence for clean energy and EVs. Geopolitically vital.",
  },
  {
    company: "Glassless",
    founder: "Giorgio Sleiter",
    cat: "Deep Tech & Hardware",
    score: 9,
    desc: "Vision-correcting software enabling 2 billion people to use screens without reading glasses. No hardware needed — massive addressable market.",
  },
  {
    company: "Damian Alvarez Paggi (Nano)",
    founder: "Damian Alvarez Paggi",
    cat: "HealthTech & BioTech",
    score: 9,
    desc: "Lego-like modular platform for programmable nanospace engineering and next-gen immunotherapies. Early but potentially foundational biotech.",
  },
  {
    company: "Satellives",
    founder: "Lilly Eichinger (referred)",
    cat: "Deep Tech & Hardware",
    score: 9,
    desc: "Modular satellite platforms for European space sovereignty — orbital data centres, quantum comms, edge AI. Deeply relevant geopolitically.",
  },
  {
    company: "Hyarks",
    founder: "Ander Vallejo López",
    cat: "Deep Tech & Hardware",
    score: 8,
    desc: "Autonomous ships for commercial tuna fishing — bootstrapped, first unit live, fully booked to end 2027. Niche but remarkably concrete.",
  },
  {
    company: "LimbMatch",
    founder: "Nicole Brennan",
    cat: "HealthTech & BioTech",
    score: 8,
    desc: "Independent platform for prosthetics device intelligence. 70% rejection rate is a glaring gap; founder has lived experience and early manufacturer buy-in.",
  },
  {
    company: "Cardio AI",
    founder: "Everlyn N.",
    cat: "HealthTech & BioTech",
    score: 8,
    desc: "Multi-agent AI platform unifying ECG, echo, EHR & RPM for cardiologists. Cardiovascular disease is the #1 killer — comprehensive approach stands out.",
  },
  {
    company: "Pipeline Organics",
    founder: "Andrew Raslan",
    cat: "Climate & Sustainability",
    score: 8,
    desc: "Treats 85% of water pollutants in food manufacturing and converts them to zero-carbon electricity. 22% OpEx cut in a thin-margin industry is compelling.",
  },
  {
    company: "Ultra Chain",
    founder: "Jamil Gadson",
    cat: "FinTech & Crypto",
    score: 8,
    desc: "Quantum-resistant Layer 1 with native Sharia compliance and US capital markets stack. 100K+ TPS on live testnet. Technically ambitious and regulatory-aware.",
  },
  {
    company: "Anproba",
    founder: "Stanley Agu",
    cat: "AI & Software",
    score: 8,
    desc: "On-device photorealistic virtual try-on in 1.2s with zero cloud inference cost and full GDPR biometric privacy. Technical differentiation is real.",
  },
  {
    company: "Ratio (Science Publishing)",
    founder: "Alisher Kabduakhitov",
    cat: "Other / Services",
    score: 8,
    desc: "Peer review in 92× faster and 10× cheaper, with a social layer for science communication. Systemic bottleneck with clear metrics.",
  },
  {
    company: "Prismus",
    founder: "Gonçalo Carvalho & Elisabeth Blyumin",
    cat: "AI & Software",
    score: 8,
    desc: "Predicts which scientific and technology problems are worth solving, and facilitates solving them. A 'crystal ball for R&D' with ETH physics background.",
  },
  {
    company: "Block Markets Africa",
    founder: "Tobie Van Der Spuy",
    cat: "FinTech & Crypto",
    score: 8,
    desc: "Live regulated financial rails for banks and non-banks across Africa. Fully licensed, institutional support — real infrastructure play.",
  },
  {
    company: "Quantum Envelope",
    founder: "Ava Lawrence",
    cat: "Climate & Sustainability",
    score: 8,
    desc: "Verification layer for the $8.9B methane monitoring market. Nobody owns this layer yet — first-mover in critical climate infrastructure.",
  },
  {
    company: "Vigilant Works",
    founder: "Daniel Korogodski",
    cat: "Deep Tech & Hardware",
    score: 8,
    desc: "Battle-tested counter-drone (C-UAS) system built and validated in active conflict in Ukraine in 9 months. Urgent real-world demand.",
  },
  {
    company: "UAV Orchestration (Stealth)",
    founder: "Nazarii Hrechanyk",
    cat: "Deep Tech & Hardware",
    score: 8,
    desc: "Scalable drone swarm orchestration for defence against Shaheds. Ukrainian team, ex-VC director, acquired co-founder. High urgency.",
  },
  {
    company: "PROWALK",
    founder: "Marcos Wanke",
    cat: "HealthTech & BioTech",
    score: 8,
    desc: "Purely mechanical exoskeleton for upright walking training at $3.5–5K vs $70–500K competitors. Radical cost reduction with no electronics.",
  },
  {
    company: "Trip Technology",
    founder: "Paul Ruminski",
    cat: "Deep Tech & Hardware",
    score: 7,
    desc: "Physical AI for real-time transport asset repositioning using proven autonomous systems. Strong foundation, large market.",
  },
  {
    company: "AI Sims (Stealth)",
    founder: "Cris Lenta",
    cat: "AI & Software",
    score: 7,
    desc: "AI life simulation game with 13h average session times and tens of thousands of players. Compelling engagement metric; MIT press paper adds credibility.",
  },
  {
    company: "Godfather",
    founder: "Maksym Pundyk",
    cat: "AI & Software",
    score: 7,
    desc: "LLM that maps your full relationship graph to tell you exactly who can help you reach any goal. Network intelligence with clear acquisition risk.",
  },
  {
    company: "Smartventory",
    founder: "Jannis B.",
    cat: "AI & Software",
    score: 7,
    desc: "Voice + IoT interface to bring AI intelligence to blue-collar workers. Bridges the gap between LLM capability and physical workforce.",
  },
  {
    company: "Sirius GreenTech / Serial Alice",
    founder: "Nelson Vicente",
    cat: "Climate & Sustainability",
    score: 7,
    desc: "Renewable AI infrastructure with verifiable compute evidence. Trust layer for the AI economy — early but important concept.",
  },
  {
    company: "UniRents",
    founder: "Davide Senigalliesi",
    cat: "Climate & Sustainability",
    score: 7,
    desc: "Circular ownership infrastructure — refurbish and re-rent any physical product. Amazon for a world where nothing gets thrown away.",
  },
  {
    company: "Clarion",
    founder: "Abdul Wasey Bilgrami",
    cat: "AI & Software",
    score: 7,
    desc: "'Cursor for PMs' — AI product brain from customer signals to shipped code. Dual specs for humans and coding agents is a genuinely novel approach.",
  },
  {
    company: "Moonlight (Sleep/Health)",
    founder: "Viktor Bánczi",
    cat: "HealthTech & BioTech",
    score: 7,
    desc: "Camera-based biometric health intelligence. 'Camera as the next interface into human health' is a strong thesis with large market.",
  },
  {
    company: "Imperion",
    founder: "Andres Pelaez",
    cat: "AI & Software",
    score: 7,
    desc: "Local-first infrastructure reducing token costs for AI coding agents via persistent context and distributed compute. Addresses a real budget crisis.",
  },
  {
    company: "Orikili",
    founder: "Oluwasomidotun Amujo",
    cat: "AI & Software",
    score: 7,
    desc: "Sovereign cognitive OS running inside enterprise VPC to bypass data residency blockers. 90%+ gross margin model is compelling.",
  },
  {
    company: "SpawnX",
    founder: "Vladimir Kaverin",
    cat: "Climate & Sustainability",
    score: 7,
    desc: "Automated mushroom farming with subscription model — 'Nvidia for mycelium'. Mycelium-based sector is genuinely emergent.",
  },
  {
    company: "IdanPay",
    founder: "Oniyemofe Godgift",
    cat: "FinTech & Crypto",
    score: 7,
    desc: "Layer 2 commerce control infrastructure for Africa targeting ₦10 Trillion collection failure. ₦150M binding contract on day 1 is strong signal.",
  },
  {
    company: "EVAAI Labs",
    founder: "Fardan Qureshi",
    cat: "HealthTech & BioTech",
    score: 7,
    desc: "Deterministic AI triage/clinical truth engine for EU healthcare. 10K+ live sessions. 'Deterministic' is a bold and valuable claim.",
  },
  {
    company: "ObotX",
    founder: "ObotX",
    cat: "Deep Tech & Hardware",
    score: 7,
    desc: "Open-source universal robotics platform. Open-source ethos in hardware is genuinely contrarian.",
  },
  {
    company: "Veracity AI",
    founder: "Veracity",
    cat: "AI & Software",
    score: 7,
    desc: "AI transcription that cites sources to defend journalistic integrity. Clear use case, timely given misinformation crisis.",
  },
  {
    company: "KeepOS",
    founder: "Jeremiah Onojah",
    cat: "Emerging Markets",
    score: 7,
    desc: "Growth infrastructure for African hospitality — digitising ops, payments, retention for an underserved $33B market.",
  },
  {
    company: "Tattd",
    founder: "Laura Schaack",
    cat: "AI & Software",
    score: 6,
    desc: "Vertical GenAI for tattoo/fashion design with patents filed. Niche entry into a broader creative design market.",
  },
  {
    company: "Consolidocs",
    founder: "Tina Fernandez",
    cat: "AI & Software",
    score: 6,
    desc: "Post-signature contract intelligence for enterprise finance. Solid legaltech with deterministic accuracy claim.",
  },
  {
    company: "JACKAL",
    founder: "Steffen Valle",
    cat: "AI & Software",
    score: 6,
    desc: "Psychometric tool that reads decision-making under pressure and refuses to deliver verdicts when signal is too weak. Contrarian integrity angle.",
  },
  {
    company: "BeAFox",
    founder: "Alexandru Tapelea",
    cat: "FinTech & Crypto",
    score: 6,
    desc: "AI financial companion for young people who can't apply financial theory to real life. Accessible fintech space.",
  },
  {
    company: "KeepWatch",
    founder: "Esan Akintunde Brown",
    cat: "HealthTech & BioTech",
    score: 6,
    desc: "Syncing daily behavior to moments that matter. 154K+ MAU with strong retention. Interesting engagement.",
  },
  {
    company: "Aule",
    founder: "Cole Archer",
    cat: "AI & Software",
    score: 6,
    desc: "Agentic digital compliance solution for UK construction (MTD, CIS, carbon). Timely given HMRC reforms.",
  },
  {
    company: "HRwise AI",
    founder: "Farid Aghamalioghlu",
    cat: "AI & Software",
    score: 6,
    desc: "AI-native talent intelligence replacing legacy HR SaaS. Real-time skills gap, mobility, and succession decisions.",
  },
  {
    company: "Felicity",
    founder: "Tiger Zhang",
    cat: "AI & Software",
    score: 6,
    desc: "Agent-to-agent layer for consumer relationship coordination. Intriguing category.",
  },
  {
    company: "REOS",
    founder: "Marcus Gladh",
    cat: "AI & Software",
    score: 6,
    desc: "AI-native OS for restaurants — voice orders, POS, kitchen display, and delivery in one stack. Vertical SaaS with real production deployment.",
  },
  {
    company: "Saraha Mind",
    founder: "Abhishek Patel",
    cat: "HealthTech & BioTech",
    score: 6,
    desc: "Evidence-based human development platform, founder trained with monks 1.5 years. Authentic origin.",
  },
  {
    company: "Zephior (RFP)",
    founder: "Alexander Vizi",
    cat: "AI & Software",
    score: 6,
    desc: "RFP solution with 90% faster execution time. B2B procurement automation with revenue and SOCII certification.",
  },
  {
    company: "Zelló AI",
    founder: "Kaushal Sharma",
    cat: "AI & Software",
    score: 6,
    desc: "AI-native workspace connecting meetings, emails, notes and workflows. Strong concept.",
  },
  {
    company: "Biosphere Rocks",
    founder: "Fernando Rosso",
    cat: "AI & Software",
    score: 6,
    desc: "AI + blockchain operational coordination and traceability infrastructure. Entering pilot phase.",
  },
  {
    company: "Famylup",
    founder: "Chris Lunardi",
    cat: "Other / Services",
    score: 6,
    desc: "Platform matching people with shared family intentions to combat declining fertility and loneliness. Unique angle on a real social problem.",
  },
  {
    company: "Ohcargo",
    founder: "Wilson Kennedy",
    cat: "Emerging Markets",
    score: 6,
    desc: "Reliable logistics for Kenya manufacturers without them owning trucks. Classic emerging market infrastructure, real pain point.",
  },
  {
    company: "Teamo AI",
    founder: "Lukas Komar",
    cat: "AI & Software",
    score: 6,
    desc: "Corporate AI for SMBs in blue-collar industries. -45% scrap/errors is a concrete measurable outcome.",
  },
  {
    company: "Pipeline Inc",
    founder: "Hans Dekker",
    cat: "AI & Software",
    score: 5,
    desc: "Programmatic cold outreach engine guided by an AI SDR. Execution-focused.",
  },
  {
    company: "Sanctum Secure",
    founder: "Kevin George",
    cat: "Other / Services",
    score: 5,
    desc: "Offline-first digital infrastructure for UHNW families. Sensible and niche.",
  },
  {
    company: "TheBenefactor.net",
    founder: "Darren Guimont",
    cat: "Other / Services",
    score: 5,
    desc: "Token-based value-sharing platform built organically. Interesting model.",
  },
  {
    company: "Pearstop",
    founder: "Stephanie Wiechers",
    cat: "AI & Software",
    score: 5,
    desc: "Procurement data quality for built environment. Niche B2B data product with enterprise client traction.",
  },
  {
    company: "Farm-to-consumer marketplace",
    founder: "Ima Hackh",
    cat: "Climate & Sustainability",
    score: 5,
    desc: "Connecting European consumers to farms, cutting food waste. Meaningful mission.",
  },
  {
    company: "POCO",
    founder: "윤주봉",
    cat: "AI & Software",
    score: 5,
    desc: "AI portfolio mentor for designers — upload images, get structured case studies. Niche but functional.",
  },
  {
    company: "BeMe",
    founder: "Dougie Toal",
    cat: "AI & Software",
    score: 5,
    desc: "Unified comms for self-employed tradespeople, backed by Google and Meta. Useful.",
  },
]

const cats = ["all", ...Object.keys(CAT_COLORS)]

export default function StartupDirectory() {
  const [activeCat, setActiveCat] = useState("all")

  const filtered = activeCat === "all" ? data : data.filter((d) => d.cat === activeCat)
  const sorted = [...filtered].sort((a, b) => b.score - a.score)

  const avg = (filtered.reduce((s, d) => s + d.score, 0) / filtered.length).toFixed(1)
  const top = filtered.filter((d) => d.score >= 8).length
  const max = Math.max(...filtered.map((d) => d.score))

  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-2xl font-semibold text-foreground">Startup Directory</h1>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg bg-muted p-3">
            <div className="text-xs text-muted-foreground">Total startups</div>
            <div className="text-xl font-medium text-foreground">{filtered.length}</div>
          </div>
          <div className="rounded-lg bg-muted p-3">
            <div className="text-xs text-muted-foreground">Avg score</div>
            <div className="text-xl font-medium text-foreground">{avg}/10</div>
          </div>
          <div className="rounded-lg bg-muted p-3">
            <div className="text-xs text-muted-foreground">{"Score ≥8"}</div>
            <div className="text-xl font-medium text-foreground">{top}</div>
          </div>
          <div className="rounded-lg bg-muted p-3">
            <div className="text-xs text-muted-foreground">Top score</div>
            <div className="text-xl font-medium text-foreground">{max}/10</div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCat(c)}
              className={`rounded-full border px-3 py-1 text-xs transition-all ${
                c === activeCat
                  ? c === "all"
                    ? "border-transparent bg-[#444441] text-white"
                    : "border-transparent text-white"
                  : "border-border bg-background text-muted-foreground hover:border-foreground/20"
              }`}
              style={
                c === activeCat && c !== "all"
                  ? { backgroundColor: CAT_COLORS[c]?.tag }
                  : undefined
              }
            >
              {c === "all" ? `All (${data.length})` : c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((d, i) => {
            const cc = CAT_COLORS[d.cat]
            const isArenify = d.company === "Arenify"
            
            if (isArenify) {
              return (
                <div
                  key={i}
                  className="arena-card flex flex-col gap-2 rounded-lg p-4"
                >
                  {/* Laser effects */}
                  <div className="arena-laser-1" />
                  <div className="arena-laser-2" />
                  <div className="arena-laser-vertical" />
                  <div className="arena-spotlight" />
                  
                  {/* Corner brackets */}
                  <div className="arena-corner arena-corner-tl" />
                  <div className="arena-corner arena-corner-tr" />
                  <div className="arena-corner arena-corner-bl" />
                  <div className="arena-corner arena-corner-br" />
                  
                  <div className="arena-card-content flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold text-purple-300 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]">
                          {d.company}
                        </div>
                        <div className="text-xs text-purple-200/70">{d.founder}</div>
                      </div>
                      <div
                        className="flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-bold bg-gradient-to-br from-purple-500 to-violet-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.6)]"
                      >
                        {d.score}
                      </div>
                    </div>
                    <span
                      className="inline-block self-start rounded-full px-2 py-0.5 text-[11px] font-medium bg-purple-500/20 text-purple-300 border border-purple-500/40"
                    >
                      {d.cat}
                    </span>
                    <p className="text-xs leading-relaxed text-gray-400">{d.desc}</p>
                  </div>
                </div>
              )
            }
            
            return (
              <div
                key={i}
                className="flex flex-col gap-2 rounded-lg border border-border bg-card p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-medium text-foreground">{d.company}</div>
                    <div className="text-xs text-muted-foreground">{d.founder}</div>
                  </div>
                  <div
                    className="flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-medium"
                    style={{ backgroundColor: scoreBg(d.score), color: scoreColor(d.score) }}
                  >
                    {d.score}
                  </div>
                </div>
                <span
                  className="inline-block self-start rounded-full px-2 py-0.5 text-[11px] font-medium"
                  style={{ backgroundColor: cc?.bg, color: cc?.tag }}
                >
                  {d.cat}
                </span>
                <p className="text-xs leading-relaxed text-muted-foreground">{d.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </main>
  )
}
