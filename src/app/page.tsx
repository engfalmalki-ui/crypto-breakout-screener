"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bot,
  ChevronDown,
  Gauge,
  LineChart,
  Play,
  RefreshCcw,
  ShieldCheck,
  Signal,
  Sparkles,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";

type Asset = {
  ticker: string;
  name: string;
  price: string;
  marketCap: string;
  volume24h: string;
  volumeVs30d: number;
  rsi: number;
  distance90d: number;
  perfBTC: number;
  perfETH: number;
  oi: string;
  funding: string;
  setupScore: number;
  triggerScore: number;
  totalScore: number;
  risk: "Low" | "Medium" | "High";
  isNew: boolean;
  entry: string;
  stop: string;
  t1: string;
  t2: string;
  t3: string;
  catalyst: string;
  summary: string;
  sector: string;
};

const MOCK_SCAN: Asset[] = [
  {
    ticker: "SUI",
    name: "Sui Network",
    sector: "L1 / Move",
    price: "$3.84",
    marketCap: "$12.1B",
    volume24h: "$1.2B",
    volumeVs30d: 42,
    rsi: 67,
    distance90d: 3.2,
    perfBTC: 38,
    perfETH: 44,
    oi: "Rising",
    funding: "+0.01%",
    setupScore: 93,
    triggerScore: 88,
    totalScore: 91,
    risk: "Medium",
    isNew: true,
    entry: "$3.70 - $3.90",
    stop: "$3.35",
    t1: "$4.10",
    t2: "$4.80",
    t3: "$5.50",
    catalyst: "Ecosystem growth + DEX volume surge + institutional accumulation signals",
    summary:
      "SUI is showing strong relative strength against BTC and ETH with volume expansion above the 30D average. Setup score and trigger score are both high, so this would be a priority breakout candidate in the MVP scanner.",
  },
  {
    ticker: "TAO",
    name: "Bittensor",
    sector: "AI / Compute",
    price: "$520",
    marketCap: "$4.2B",
    volume24h: "$380M",
    volumeVs30d: 67,
    rsi: 70,
    distance90d: 1.8,
    perfBTC: 55,
    perfETH: 63,
    oi: "Rising fast",
    funding: "+0.02%",
    setupScore: 90,
    triggerScore: 88,
    totalScore: 89,
    risk: "Medium",
    isNew: true,
    entry: "$500 - $525",
    stop: "$445",
    t1: "$540",
    t2: "$640",
    t3: "$780",
    catalyst: "AI narrative + subnet expansion + validator ecosystem growth",
    summary:
      "TAO has one of the strongest momentum profiles in the mock universe. Volume expansion is aggressive, but funding is still acceptable in this sample, so the signal is strong but should be monitored for crowding.",
  },
  {
    ticker: "INJ",
    name: "Injective",
    sector: "DeFi / L1",
    price: "$22.40",
    marketCap: "$2.1B",
    volume24h: "$290M",
    volumeVs30d: 31,
    rsi: 63,
    distance90d: 4.1,
    perfBTC: 28,
    perfETH: 34,
    oi: "Increasing",
    funding: "+0.005%",
    setupScore: 87,
    triggerScore: 82,
    totalScore: 85,
    risk: "Medium",
    isNew: false,
    entry: "$21.50 - $22.80",
    stop: "$19.00",
    t1: "$24.00",
    t2: "$28.50",
    t3: "$34.00",
    catalyst: "DeFi TVL expansion + institutional derivatives products",
    summary:
      "INJ has a clean uptrend with healthy derivatives confirmation. It is not the newest signal, but it remains a strong watchlist candidate because the structure is still constructive.",
  },
  {
    ticker: "STX",
    name: "Stacks",
    sector: "BTC L2",
    price: "$1.62",
    marketCap: "$2.7B",
    volume24h: "$210M",
    volumeVs30d: 38,
    rsi: 65,
    distance90d: 2.9,
    perfBTC: 31,
    perfETH: 38,
    oi: "Rising",
    funding: "+0.008%",
    setupScore: 84,
    triggerScore: 82,
    totalScore: 83,
    risk: "Low",
    isNew: false,
    entry: "$1.55 - $1.65",
    stop: "$1.35",
    t1: "$1.72",
    t2: "$2.10",
    t3: "$2.60",
    catalyst: "Bitcoin L2 narrative + sBTC + BTC DeFi growth",
    summary:
      "STX has a favorable risk profile and a strong BTC-related narrative. In a live scanner, this type of setup would be ideal for alerts after confirmation above weekly resistance.",
  },
  {
    ticker: "SEI",
    name: "Sei Network",
    sector: "Parallel EVM",
    price: "$0.42",
    marketCap: "$1.8B",
    volume24h: "$180M",
    volumeVs30d: 22,
    rsi: 61,
    distance90d: 4.8,
    perfBTC: 24,
    perfETH: 29,
    oi: "Steady rise",
    funding: "+0.003%",
    setupScore: 82,
    triggerScore: 74,
    totalScore: 79,
    risk: "Medium",
    isNew: false,
    entry: "$0.405 - $0.425",
    stop: "$0.355",
    t1: "$0.455",
    t2: "$0.540",
    t3: "$0.650",
    catalyst: "Parallelized EVM upgrade + gaming and DeFi dApps",
    summary:
      "SEI has a good setup, but the trigger score is weaker because the volume expansion is not as strong as the leaders. This is a watch candidate rather than an urgent breakout.",
  },
  {
    ticker: "OP",
    name: "Optimism",
    sector: "L2 / Superchain",
    price: "$2.41",
    marketCap: "$3.1B",
    volume24h: "$198M",
    volumeVs30d: 18,
    rsi: 58,
    distance90d: 5.1,
    perfBTC: 16,
    perfETH: 19,
    oi: "Flat / improving",
    funding: "+0.002%",
    setupScore: 78,
    triggerScore: 66,
    totalScore: 75,
    risk: "Medium",
    isNew: false,
    entry: "$2.32 - $2.45",
    stop: "$2.12",
    t1: "$2.62",
    t2: "$2.95",
    t3: "$3.40",
    catalyst: "Superchain activity + L2 rotation",
    summary:
      "OP barely qualifies in this sample. It has a decent setup but needs stronger volume and cleaner breakout confirmation before becoming a high-priority alert.",
  },
];

function riskColor(risk: Asset["risk"]) {
  if (risk === "Low") return "#00ff87";
  if (risk === "Medium") return "#ffd166";
  return "#ff4d6d";
}

function scoreColor(score: number) {
  if (score >= 90) return "#00ff87";
  if (score >= 85) return "#34d399";
  if (score >= 80) return "#ffd166";
  return "#f59e0b";
}

function StatCard({ icon: Icon, label, value, hint }: { icon: any; label: string; value: string; hint: string }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">
        <Icon size={20} />
      </div>
      <div>
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        <div className="stat-hint">{hint}</div>
      </div>
    </div>
  );
}

function Metric({ label, value, good, color }: { label: string; value: string; good?: boolean; color?: string }) {
  return (
    <div className="metric-box">
      <span>{label}</span>
      <b style={{ color: color || (good ? "#00ff87" : "#e2e8f0") }}>{value}</b>
    </div>
  );
}

function ScorePill({ label, value }: { label: string; value: number }) {
  const color = scoreColor(value);
  return (
    <div className="score-pill">
      <div className="score-pill-top">
        <span>{label}</span>
        <b style={{ color }}>{value}</b>
      </div>
      <div className="score-track">
        <div className="score-fill" style={{ width: `${value}%`, background: color }} />
      </div>
    </div>
  );
}

function AssetCard({ asset, rank }: { asset: Asset; rank: number }) {
  const [open, setOpen] = useState(false);
  const color = scoreColor(asset.totalScore);

  return (
    <article className="asset-card" onClick={() => setOpen(!open)} style={{ borderColor: asset.isNew ? "#ffd16670" : "#1e2d45" }}>
      <div className="asset-glow" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
      {asset.isNew && <div className="new-badge">🚨 NEW</div>}

      <div className="asset-main">
        <div className="rank">#{rank}</div>
        <div className="coin-logo" style={{ color, borderColor: `${color}80`, background: `${color}18` }}>
          {asset.ticker.slice(0, 4)}
        </div>
        <div className="asset-title">
          <div className="asset-name-row">
            <h3>{asset.ticker}</h3>
            <span>{asset.name}</span>
            <em>{asset.sector}</em>
          </div>
          <p>{asset.price} · MCap {asset.marketCap} · 24H Vol {asset.volume24h}</p>
        </div>
        <div className="main-score" style={{ color }}>
          {asset.totalScore}
          <small>/100</small>
        </div>
      </div>

      <div className="metrics-grid">
        <Metric label="VOL vs 30D" value={`+${asset.volumeVs30d}%`} good />
        <Metric label="RSI" value={`${asset.rsi}`} />
        <Metric label="90D HIGH" value={`-${asset.distance90d}%`} />
        <Metric label="vs BTC" value={`+${asset.perfBTC}%`} good />
        <Metric label="vs ETH" value={`+${asset.perfETH}%`} good />
        <Metric label="OI" value={asset.oi} />
        <Metric label="FUNDING" value={asset.funding} />
        <Metric label="RISK" value={asset.risk} color={riskColor(asset.risk)} />
      </div>

      <div className="score-row">
        <ScorePill label="Setup" value={asset.setupScore} />
        <ScorePill label="Trigger" value={asset.triggerScore} />
      </div>

      {open && (
        <div className="expanded-panel">
          <div className="trade-grid">
            <Metric label="ENTRY" value={asset.entry} color="#60a5fa" />
            <Metric label="STOP" value={asset.stop} color="#ff4d6d" />
            <Metric label="TP1" value={asset.t1} color="#00ff87" />
            <Metric label="TP2" value={asset.t2} color="#7bed9f" />
            <Metric label="TP3" value={asset.t3} color="#a8edbc" />
          </div>
          <div className="note-card catalyst">
            <b>⚡ Catalyst</b>
            <p>{asset.catalyst}</p>
          </div>
          <div className="note-card">
            <b>Scanner Read</b>
            <p>{asset.summary}</p>
          </div>
        </div>
      )}

      <div className="expand-line">
        <ChevronDown size={14} style={{ transform: open ? "rotate(180deg)" : "none" }} />
        {open ? "Collapse signal" : "Open signal details"}
      </div>
    </article>
  );
}

export default function CryptoBreakoutDashboard() {
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const [minScore, setMinScore] = useState(75);

  const sorted = useMemo(
    () => MOCK_SCAN.filter((a) => a.totalScore >= minScore).sort((a, b) => b.totalScore - a.totalScore),
    [minScore]
  );

  const newSignals = sorted.filter((a) => a.isNew).length;
  const avgScore = Math.round(sorted.reduce((sum, a) => sum + a.totalScore, 0) / Math.max(sorted.length, 1));

  function runScan() {
    setLoading(true);
    setVisible(false);
    setTimeout(() => {
      setLoading(false);
      setVisible(true);
    }, 1350);
  }

  return (
    <main className="dashboard-shell">
      <div className="background-grid" />
      <div className="orb orb-one" />
      <div className="orb orb-two" />

      <aside className="sidebar">
        <div className="logo-mark"><Sparkles size={24} /></div>
        <nav>
          <a className="active"><BarChart3 size={18} /> Scanner</a>
          <a><Bell size={18} /> Alerts</a>
          <a><Bot size={18} /> Bot</a>
          <a><ShieldCheck size={18} /> Risk</a>
        </nav>
        <div className="side-status">
          <span /> Local MVP
        </div>
      </aside>

      <section className="content">
        <header className="hero">
          <div>
            <div className="eyebrow"><Signal size={14} /> LIVE MOCK SCANNER · V1</div>
            <h1>Crypto Breakout Screener</h1>
            <p>واجهة احترافية للتجربة الآن. بعدها نربط API حقيقي + Telegram Alerts.</p>
          </div>
          <button className="run-button" onClick={runScan} disabled={loading}>
            {loading ? <span className="spinner" /> : <Play size={15} fill="white" />}
            {loading ? "SCANNING..." : "RUN SCAN"}
          </button>
        </header>

        <div className="status-strip">
          <span className={loading ? "status-dot pulse" : "status-dot"} />
          {visible ? `Last scan: now · ${sorted.length} qualifying assets · ${newSignals} new` : "Awaiting scan · threshold 75+"}
        </div>

        <section className="stats-grid">
          <StatCard icon={Activity} label="Universe" value="Watchlist v1" hint="قبل Top 300" />
          <StatCard icon={Zap} label="Signals" value={visible ? String(sorted.length) : "—"} hint="Score ≥ threshold" />
          <StatCard icon={AlertTriangle} label="New Breakouts" value={visible ? String(newSignals) : "—"} hint="NEW candidates" />
          <StatCard icon={Gauge} label="Avg Score" value={visible ? String(avgScore) : "—"} hint="Signal quality" />
        </section>

        <section className="filter-panel">
          <div className="panel-title"><Target size={17} /> Filters & Rules</div>
          <label>
            Min Score
            <select value={minScore} onChange={(e) => setMinScore(Number(e.target.value))}>
              <option value={75}>75+</option>
              <option value={80}>80+</option>
              <option value={85}>85+</option>
              <option value={90}>90+</option>
            </select>
          </label>
          <div className="rule-chip">MCap &gt; $100M</div>
          <div className="rule-chip">Volume &gt; $50M</div>
          <div className="rule-chip">Volume vs 30D &gt; 15%</div>
          <div className="rule-chip">RSI 55 - 75</div>
          <div className="rule-chip">EMA20 &gt; EMA50 &gt; EMA200</div>
          <div className="rule-chip">Near 90D High &lt; 5%</div>
          <button className="reset-button" onClick={() => setMinScore(75)}><RefreshCcw size={14} /> Reset</button>
        </section>

        {loading && (
          <section className="empty-state">
            <span className="big-spinner" />
            <b>Analyzing market structure...</b>
            <p>Volume expansion · trend alignment · relative strength · breakout quality</p>
          </section>
        )}

        {!loading && !visible && (
          <section className="empty-state">
            <LineChart size={56} />
            <b>Ready to scan</b>
            <p>اضغط RUN SCAN عشان تشوف تجربة الواجهة الجديدة.</p>
          </section>
        )}

        {!loading && visible && (
          <section className="results-section">
            {newSignals > 0 && (
              <div className="alert-banner">
                <div>🚨</div>
                <div>
                  <b>NEW BREAKOUT CANDIDATES DETECTED</b>
                  <p>{newSignals} assets scoring high and marked as new opportunities.</p>
                </div>
                <ArrowUpRight size={18} />
              </div>
            )}

            <div className="result-heading">
              <span>{sorted.length} QUALIFYING ASSETS · SORTED BY SCORE</span>
              <span>Mock Data · API next</span>
            </div>

            <div className="asset-list">
              {sorted.map((asset, index) => <AssetCard key={asset.ticker} asset={asset} rank={index + 1} />)}
            </div>
          </section>
        )}

        <footer>
          FOR INFORMATIONAL PURPOSES ONLY · NOT FINANCIAL ADVICE · NEXT STEP: Real API + GitHub + Vercel
        </footer>
      </section>
    </main>
  );
}
