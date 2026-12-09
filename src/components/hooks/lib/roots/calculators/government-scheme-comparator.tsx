
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Coins,
  ExternalLink,
  Landmark,
  LockKeyhole,
  Plus,
  Scale,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";

export const Route = createFileRoute(
  "/calculators/government-scheme-comparator",
)({
  component: GovernmentSchemeComparatorPage,
});

type Scheme = {
  id: string;
  name: string;
  short: string;
  rate: string;
  rateValue: number;
  tenure: string;
  interest: string;
  tax: string;
  liquidity: string;
  audience: string;
  color: string;
  description: string;
  minimum: string;
  maximum: string;
  badge: string;
};

const schemes: Scheme[] = [
  {
    id: "ppf",
    name: "Public Provident Fund",
    short: "PPF",
    rate: "7.1%",
    rateValue: 7.1,
    tenure: "15 years",
    interest: "Yearly compounded",
    tax: "Eligible deposits may qualify under 80C; interest and maturity are tax-exempt under applicable rules",
    liquidity: "Loans and partial withdrawals after prescribed periods",
    audience: "Long-term wealth building",
    color: "#B8F34A",
    description: "A long-term savings option with tax-efficient growth.",
    minimum: "₹500 / year",
    maximum: "₹1.5 lakh / year",
    badge: "Long-term",
  },
  {
    id: "ssa",
    name: "Sukanya Samriddhi Yojana",
    short: "SSY",
    rate: "8.2%",
    rateValue: 8.2,
    tenure: "21 years",
    interest: "Yearly compounded",
    tax: "Eligible deposits may qualify under 80C; interest and maturity are tax-exempt under applicable rules",
    liquidity: "Limited withdrawal for eligible education or other permitted purposes",
    audience: "Eligible girl child",
    color: "#FF8EB7",
    description: "A dedicated savings scheme for a girl child's future.",
    minimum: "₹250 / year",
    maximum: "₹1.5 lakh / year",
    badge: "Girl child",
  },
  {
    id: "scss",
    name: "Senior Citizens Savings Scheme",
    short: "SCSS",
    rate: "8.2%",
    rateValue: 8.2,
    tenure: "5 years",
    interest: "Paid quarterly",
    tax: "Eligible deposits may qualify under 80C; interest is taxable",
    liquidity: "Premature closure permitted subject to applicable conditions",
    audience: "Eligible senior citizens",
    color: "#FFC36A",
    description: "Designed for eligible senior citizens seeking periodic income.",
    minimum: "₹1,000",
    maximum: "₹30 lakh",
    badge: "Quarterly income",
  },
  {
    id: "nsc",
    name: "National Savings Certificate",
    short: "NSC",
    rate: "7.7%",
    rateValue: 7.7,
    tenure: "5 years",
    interest: "Yearly compounded; payable at maturity",
    tax: "Eligible investment may qualify under 80C; interest is generally taxable",
    liquidity: "Premature encashment only in specified circumstances",
    audience: "Fixed-term savings",
    color: "#8BC7FF",
    description: "A fixed-tenure savings certificate with maturity-based returns.",
    minimum: "₹1,000",
    maximum: "No maximum limit",
    badge: "Fixed tenure",
  },
  {
    id: "kvp",
    name: "Kisan Vikas Patra",
    short: "KVP",
    rate: "7.5%",
    rateValue: 7.5,
    tenure: "115 months",
    interest: "Compounded yearly",
    tax: "Investment does not qualify under 80C; interest is taxable",
    liquidity: "Premature encashment after the prescribed period and conditions",
    audience: "Goal-based lump-sum saving",
    color: "#C6A6FF",
    description: "A savings certificate designed to double the invested amount.",
    minimum: "₹1,000",
    maximum: "No maximum limit",
    badge: "Doubles at maturity",
  },
  {
    id: "mis",
    name: "Monthly Income Scheme",
    short: "MIS",
    rate: "7.4%",
    rateValue: 7.4,
    tenure: "5 years",
    interest: "Paid monthly",
    tax: "Interest is taxable; investment does not qualify under 80C",
    liquidity: "Premature closure permitted after one year, subject to deductions",
    audience: "Regular monthly income",
    color: "#FFAD83",
    description: "Provides a monthly interest payout on a lump-sum deposit.",
    minimum: "₹1,000",
    maximum: "₹9 lakh single / ₹15 lakh joint",
    badge: "Monthly income",
  },
  {
    id: "td",
    name: "5-Year Time Deposit",
    short: "5Y TD",
    rate: "7.5%",
    rateValue: 7.5,
    tenure: "5 years",
    interest: "Quarterly calculation; annual payout",
    tax: "5-year deposit may qualify under 80C, subject to applicable rules",
    liquidity: "Premature withdrawal subject to scheme rules",
    audience: "Fixed deposit alternative",
    color: "#72E1D0",
    description: "A fixed-term post office deposit with a predictable structure.",
    minimum: "₹1,000",
    maximum: "No maximum limit",
    badge: "Fixed deposit",
  },
];

const officialRates =
  "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=132";
const officialSchemes =
  "https://www.indiapost.gov.in/banking-services/savings";

function GovernmentSchemeComparatorPage() {
  const [selected, setSelected] = useState<string[]>([
    "ppf",
    "scss",
    "nsc",
  ]);
  const [showAll, setShowAll] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "details">(
    "overview",
  );

  const selectedSchemes = useMemo(
    () => schemes.filter((scheme) => selected.includes(scheme.id)),
    [selected],
  );

  const highestRate = Math.max(...selectedSchemes.map((s) => s.rateValue));

  function toggleScheme(id: string) {
    setSelected((current) => {
      if (current.includes(id)) {
        return current.length > 2 ? current.filter((item) => item !== id) : current;
      }
      if (current.length >= 4) return current;
      return [...current, id];
    });
  }

  return (
    <main className="gsc-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');

        .gsc-page {
          --bg: #171321;
          --panel: rgba(255,255,255,.045);
          --line: rgba(255,255,255,.105);
          --muted: #a8a2b5;
          --lime: #c3f36b;
          --pink: #fa83b4;
          min-height: 100vh;
          padding: 34px clamp(16px, 4vw, 58px) 80px;
          color: #f8f4ff;
          background:
            radial-gradient(ellipse at 82% 8%, rgba(147,78,183,.22), transparent 35%),
            radial-gradient(ellipse at 4% 36%, rgba(195,243,107,.08), transparent 32%),
            linear-gradient(145deg,#171321 0%,#21172d 52%,#171321 100%);
          font-family: 'Manrope', sans-serif;
          overflow: hidden;
        }
        .gsc-page * { box-sizing: border-box; }
        .gsc-shell { max-width: 1320px; margin: auto; }
        .gsc-top {
          display:flex; justify-content:space-between; align-items:center;
          gap:16px; margin-bottom:42px;
        }
        .gsc-back {
          display:inline-flex; align-items:center; gap:9px; color:#c5bdcf;
          text-decoration:none; font-size:13px; font-weight:700;
          transition:.25s;
        }
        .gsc-back:hover { color:var(--lime); transform:translateX(-3px); }
        .gsc-brand {
          display:flex; align-items:center; gap:9px; color:#c3f36b;
          font:500 11px 'DM Mono',monospace; letter-spacing:2px;
        }
        .gsc-brand-mark {
          display:grid; place-items:center; width:30px; height:30px;
          border:1px solid rgba(195,243,107,.35); border-radius:10px;
          background:rgba(195,243,107,.08);
        }
        .gsc-hero {
          position:relative; display:grid; grid-template-columns:1.25fr .75fr;
          gap:35px; align-items:center; padding:36px 0 54px;
        }
        .gsc-kicker {
          display:inline-flex; align-items:center; gap:8px; color:var(--lime);
          font:500 11px 'DM Mono',monospace; letter-spacing:2px;
          text-transform:uppercase;
        }
        .gsc-kicker:before {
          content:''; width:23px; height:1px; background:var(--lime);
        }
        .gsc-hero h1 {
          margin:18px 0 16px; max-width:760px;
          font:700 clamp(38px,5.5vw,72px)/1.04 'Space Grotesk',sans-serif;
          letter-spacing:-3.8px;
        }
        .gsc-hero h1 span {
          color:var(--lime);
          text-shadow:0 0 36px rgba(195,243,107,.19);
        }
        .gsc-lead {
          max-width:650px; color:#b9b1c4; font-size:15px;
          line-height:1.9;
        }
        .gsc-hero-actions {
          display:flex; flex-wrap:wrap; gap:12px; margin-top:27px;
        }
        .gsc-primary, .gsc-secondary {
          display:inline-flex; align-items:center; justify-content:center;
          gap:9px; padding:13px 18px; border-radius:12px;
          font-size:12px; font-weight:800; text-decoration:none;
          transition:.25s;
        }
        .gsc-primary { color:#1b2112; background:var(--lime); }
        .gsc-primary:hover { transform:translateY(-3px); box-shadow:0 12px 32px #c3f36b30; }
        .gsc-secondary {
          color:#e8e0f1; border:1px solid var(--line);
          background:rgba(255,255,255,.035);
        }
        .gsc-secondary:hover { border-color:#c3f36b80; color:var(--lime); }
        .gsc-orbit-wrap {
          position:relative; min-height:310px; display:grid; place-items:center;
          isolation:isolate;
        }
        .gsc-orbit {
          position:absolute; width:260px; height:260px; border-radius:50%;
          border:1px solid rgba(195,243,107,.22);
          animation:gsc-spin 24s linear infinite;
        }
        .gsc-orbit:before,.gsc-orbit:after {
          content:''; position:absolute; border:1px solid rgba(250,131,180,.22);
          border-radius:50%; inset:22px;
        }
        .gsc-orbit:after {
          inset:48px; border-color:rgba(255,255,255,.13);
        }
        .gsc-orbit-dot {
          position:absolute; top:27px; left:40px; width:10px; height:10px;
          background:var(--lime); border-radius:50%;
          box-shadow:0 0 22px var(--lime);
        }
        .gsc-orbit-core {
          position:relative; display:grid; place-items:center; width:125px;
          height:125px; border-radius:36px; transform:rotate(-8deg);
          border:1px solid rgba(195,243,107,.32);
          background:linear-gradient(145deg,rgba(195,243,107,.16),rgba(250,131,180,.12));
          box-shadow:0 0 80px rgba(195,243,107,.12),inset 0 0 40px #fff1;
          animation:gsc-float 5s ease-in-out infinite;
        }
        .gsc-orbit-core svg { color:var(--lime); transform:rotate(8deg); }
        .gsc-orbit-label {
          position:absolute; bottom:5px; color:#9e96aa;
          font:10px 'DM Mono',monospace; letter-spacing:2px;
        }
        @keyframes gsc-spin { to { transform:rotate(360deg); } }
        @keyframes gsc-float { 0%,100% { translate:0 0; } 50% { translate:0 -12px; } }
        @keyframes gsc-enter { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
        @keyframes gsc-glow { 0%,100% { opacity:.45; } 50% { opacity:1; } }
        .gsc-stats {
          display:grid; grid-template-columns:repeat(3,1fr); gap:12px;
          margin:0 0 38px;
        }
        .gsc-stat {
          padding:18px 20px; border:1px solid var(--line);
          border-radius:16px; background:rgba(255,255,255,.035);
          backdrop-filter:blur(14px); animation:gsc-enter .7s both;
        }
        .gsc-stat:nth-child(2) { animation-delay:.1s; }
        .gsc-stat:nth-child(3) { animation-delay:.2s; }
        .gsc-stat-label { color:#9f97ad; font-size:10px; letter-spacing:1.4px; text-transform:uppercase; }
        .gsc-stat-value {
          margin-top:8px; font:600 25px 'Space Grotesk',sans-serif;
        }
        .gsc-stat-value em { color:var(--lime); font-style:normal; }
        .gsc-section-head {
          display:flex; justify-content:space-between; align-items:end;
          gap:15px; margin:48px 0 18px;
        }
        .gsc-section-head h2 {
          margin:0; font:600 clamp(22px,3vw,30px) 'Space Grotesk',sans-serif;
          letter-spacing:-1px;
        }
        .gsc-section-head p { margin:7px 0 0; color:#a8a0b4; font-size:12px; line-height:1.7; }
        .gsc-count {
          color:var(--lime); font:11px 'DM Mono',monospace;
          border:1px solid #c3f36b45; border-radius:30px; padding:8px 12px;
          white-space:nowrap;
        }
        .gsc-picker {
          display:grid; grid-template-columns:repeat(4,minmax(0,1fr));
          gap:12px;
        }
        .gsc-option {
          position:relative; min-height:150px; padding:17px;
          text-align:left; color:#f7f2fc; cursor:pointer;
          border:1px solid var(--line); border-radius:17px;
          background:rgba(255,255,255,.035); backdrop-filter:blur(12px);
          transition:transform .25s,border-color .25s,background .25s;
          overflow:hidden;
        }
        .gsc-option:after {
          content:''; position:absolute; width:110px; height:110px;
          right:-45px; bottom:-55px; border-radius:50%;
          background:var(--scheme-color); filter:blur(35px); opacity:.12;
          transition:.3s;
        }
        .gsc-option:hover { transform:translateY(-4px); border-color:#ffffff50; }
        .gsc-option.selected {
          border-color:var(--scheme-color); background:rgba(255,255,255,.075);
          box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--scheme-color) 20%,transparent);
        }
        .gsc-option.selected:after { opacity:.3; }
        .gsc-option-top { display:flex; justify-content:space-between; align-items:center; }
        .gsc-mini {
          color:var(--scheme-color); font:500 11px 'DM Mono',monospace;
          letter-spacing:1px;
        }
        .gsc-check {
          width:21px; height:21px; display:grid; place-items:center;
          border:1px solid #ffffff40; border-radius:7px; color:#1b2112;
        }
        .gsc-option.selected .gsc-check { background:var(--scheme-color); border-color:var(--scheme-color); }
        .gsc-option strong { display:block; margin:18px 0 6px; font-size:13px; }
        .gsc-option small { color:#a9a1b4; font-size:10px; }
        .gsc-rate { margin-top:11px; color:var(--scheme-color); font:600 20px 'Space Grotesk',sans-serif; }
        .gsc-toolbar {
          display:flex; justify-content:space-between; align-items:center;
          flex-wrap:wrap; gap:12px; margin:25px 0 15px;
        }
        .gsc-tabs {
          display:flex; gap:5px; padding:4px; border-radius:11px;
          border:1px solid var(--line); background:#ffffff08;
        }
        .gsc-tab {
          border:0; border-radius:8px; padding:9px 13px; cursor:pointer;
          color:#a9a1b4; background:transparent; font:700 11px 'Manrope',sans-serif;
        }
        .gsc-tab.active { background:#c3f36b; color:#1b2112; }
        .gsc-clear {
          display:inline-flex; align-items:center; gap:6px; border:0;
          background:transparent; color:#a9a1b4; cursor:pointer; font-size:11px;
        }
        .gsc-clear:hover { color:var(--pink); }
        .gsc-compare-grid {
          display:grid; grid-template-columns:repeat(3,minmax(0,1fr));
          gap:13px; align-items:stretch;
        }
        .gsc-compare-card {
          position:relative; padding:21px; border:1px solid var(--line);
          border-radius:19px; background:linear-gradient(145deg,rgba(255,255,255,.065),rgba(255,255,255,.018));
          overflow:hidden; animation:gsc-enter .55s both;
        }
        .gsc-compare-card:before {
          content:''; position:absolute; left:0; top:0; height:2px; width:100%;
          background:var(--scheme-color);
          box-shadow:0 0 18px var(--scheme-color);
        }
        .gsc-card-head { display:flex; justify-content:space-between; gap:10px; }
        .gsc-card-head small { color:var(--scheme-color); font:11px 'DM Mono',monospace; }
        .gsc-card-head h3 { margin:7px 0 0; font:600 17px 'Space Grotesk',sans-serif; }
        .gsc-badge {
          align-self:start; border:1px solid var(--scheme-color); color:var(--scheme-color);
          border-radius:30px; padding:5px 8px; font:9px 'DM Mono',monospace;
          white-space:nowrap;
        }
        .gsc-big-rate {
          display:flex; align-items:baseline; gap:6px; margin:27px 0 4px;
          font:600 42px 'Space Grotesk',sans-serif; color:var(--scheme-color);
          letter-spacing:-2px;
        }
        .gsc-big-rate span { color:#a8a0b4; font:10px 'DM Mono',monospace; letter-spacing:0; }
        .gsc-rate-track {
          height:4px; margin:14px 0 20px; background:#ffffff12;
          border-radius:20px; overflow:hidden;
        }
        .gsc-rate-track span {
          display:block; height:100%; width:var(--rate-width);
          background:var(--scheme-color); border-radius:20px;
          box-shadow:0 0 15px var(--scheme-color);
          animation:gsc-grow 1.2s ease both;
        }
        @keyframes gsc-grow { from { width:0; } }
        .gsc-card-info {
          display:grid; grid-template-columns:1fr 1fr; gap:14px 9px;
        }
        .gsc-info-label {
          color:#8f879c; font:9px 'DM Mono',monospace;
          letter-spacing:1px; text-transform:uppercase;
        }
        .gsc-info-value { margin-top:5px; color:#eee8f5; font-size:11px; line-height:1.6; }
        .gsc-card-description {
          margin:19px 0 0; padding-top:15px; border-top:1px solid var(--line);
          color:#aaa2b5; font-size:11px; line-height:1.7;
        }
        .gsc-table-wrap {
          overflow-x:auto; border:1px solid var(--line); border-radius:17px;
          background:rgba(255,255,255,.025);
        }
        .gsc-table { width:100%; min-width:650px; border-collapse:collapse; }
        .gsc-table th,.gsc-table td {
          padding:16px; text-align:left; border-bottom:1px solid var(--line);
          font-size:11px; line-height:1.7; vertical-align:top;
        }
        .gsc-table th { color:#c3f36b; font:10px 'DM Mono',monospace; letter-spacing:1px; }
        .gsc-table td:first-child { color:#a39bad; width:150px; }
        .gsc-table tr:last-child td { border-bottom:0; }
        .gsc-table td:not(:first-child) { color:#eee8f5; }
        .gsc-insight {
          display:flex; gap:15px; align-items:flex-start; margin-top:22px;
          padding:18px; border:1px solid #c3f36b35; border-radius:15px;
          background:linear-gradient(100deg,#c3f36b0d,#fa83b408);
        }
        .gsc-insight-icon {
          flex:none; display:grid; place-items:center; width:37px; height:37px;
          border-radius:11px; color:var(--lime); background:#c3f36b18;
        }
        .gsc-insight strong { display:block; margin:1px 0 5px; font-size:12px; }
        .gsc-insight p { margin:0; color:#aaa2b5; font-size:11px; line-height:1.8; }
        .gsc-sources {
          display:flex; flex-wrap:wrap; gap:12px; margin-top:30px;
          padding-top:22px; border-top:1px solid var(--line);
        }
        .gsc-source {
          display:inline-flex; align-items:center; gap:7px; color:#bdb5c9;
          font-size:11px; text-decoration:none; transition:.2s;
        }
        .gsc-source:hover { color:var(--lime); }
        .gsc-footnote {
          margin-top:19px; color:#81798e; font-size:10px; line-height:1.8;
        }
        .gsc-empty {
          padding:38px 20px; text-align:center; border:1px dashed #ffffff30;
          border-radius:17px; color:#aaa2b5; font-size:12px;
        }
        @media(max-width:900px) {
          .gsc-hero { grid-template-columns:1fr .55fr; }
          .gsc-picker { grid-template-columns:repeat(2,minmax(0,1fr)); }
          .gsc-compare-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
        }
        @media(max-width:620px) {
          .gsc-page { padding:22px 15px 55px; }
          .gsc-top { margin-bottom:20px; }
          .gsc-hero { grid-template-columns:1fr; padding:24px 0 32px; }
          .gsc-hero h1 { letter-spacing:-2px; }
          .gsc-orbit-wrap { min-height:220px; }
          .gsc-orbit { width:190px; height:190px; }
          .gsc-orbit-core { width:95px; height:95px; }
          .gsc-stats { gap:8px; }
          .gsc-stat { padding:13px 11px; }
          .gsc-stat-value { font-size:19px; }
          .gsc-stat-label { font-size:8px; }
          .gsc-picker { gap:8px; }
          .gsc-option { min-height:140px; padding:13px; }
          .gsc-option strong { font-size:11px; }
          .gsc-compare-grid { grid-template-columns:1fr; }
          .gsc-section-head { align-items:start; }
          .gsc-count { font-size:9px; }
        }
        @media(prefers-reduced-motion:reduce) {
          .gsc-page *, .gsc-page *:before, .gsc-page *:after {
            animation-duration:.01ms !important; animation-iteration-count:1 !important;
            scroll-behavior:auto !important; transition:none !important;
          }
        }
      `}</style>

      <div className="gsc-shell">
        <div className="gsc-top">
          <Link to="/calculators/government-savings" className="gsc-back">
            <ArrowLeft size={16} /> Government Savings
          </Link>
          <div className="gsc-brand">
            <span className="gsc-brand-mark"><Scale size={15} /></span>
            RUPEEWISE / COMPARE
          </div>
        </div>

        <section className="gsc-hero">
          <div>
            <div className="gsc-kicker">The smarter way to compare</div>
            <h1>
              Choose with <span>clarity.</span><br />
              Save with confidence.
            </h1>
            <p className="gsc-lead">
              Compare government-backed savings schemes, interest structures,
              lock-in periods and tax treatment — all in one clean view.
              Make your next savings decision with better information.
            </p>
            <div className="gsc-hero-actions">
              <a href="#scheme-picker" className="gsc-primary">
                Start comparing <ArrowUpRight size={16} />
              </a>
              <a href={officialRates} target="_blank" rel="noreferrer" className="gsc-secondary">
                Official interest rates <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="gsc-orbit-wrap" aria-hidden="true">
            <div className="gsc-orbit"><span className="gsc-orbit-dot" /></div>
            <div className="gsc-orbit-core"><Landmark size={43} /></div>
            <div className="gsc-orbit-label">GOVERNMENT-BACKED SAVINGS</div>
          </div>
        </section>

        <section className="gsc-stats">
          <div className="gsc-stat">
            <div className="gsc-stat-label">Schemes to explore</div>
            <div className="gsc-stat-value"><em>07</em> options</div>
          </div>
          <div className="gsc-stat">
            <div className="gsc-stat-label">Compare at once</div>
            <div className="gsc-stat-value"><em>04</em> schemes</div>
          </div>
          <div className="gsc-stat">
            <div className="gsc-stat-label">Backed by</div>
            <div className="gsc-stat-value"><em>Govt.</em> of India</div>
          </div>
        </section>

        <section id="scheme-picker">
          <div className="gsc-section-head">
            <div>
              <h2>Build your comparison</h2>
              <p>Select 2 to 4 schemes. Your comparison updates instantly.</p>
            </div>
            <span className="gsc-count">{selected.length} / 4 SELECTED</span>
          </div>

          <div className="gsc-picker">
            {schemes.map((scheme) => {
              const isSelected = selected.includes(scheme.id);
              return (
                <button
                  type="button"
                  key={scheme.id}
                  className={`gsc-option ${isSelected ? "selected" : ""}`}
                  style={{ "--scheme-color": scheme.color } as React.CSSProperties}
                  onClick={() => toggleScheme(scheme.id)}
                  aria-pressed={isSelected}
                >
                  <div className="gsc-option-top">
                    <span className="gsc-mini">{scheme.short}</span>
                    <span className="gsc-check">
                      {isSelected ? <Check size={13} /> : <Plus size={13} />}
                    </span>
                  </div>
                  <strong>{scheme.name}</strong>
                  <small>{scheme.badge}</small>
                  <div className="gsc-rate">{scheme.rate} <small>p.a.</small></div>
                </button>
              );
            })}
          </div>
        </section>

        <div className="gsc-toolbar">
          <div className="gsc-tabs">
            <button
              className={`gsc-tab ${activeTab === "overview" ? "active" : ""}`}
              onClick={() => setActiveTab("overview")}
              type="button"
            >
              Visual overview
            </button>
            <button
              className={`gsc-tab ${activeTab === "details" ? "active" : ""}`}
              onClick={() => setActiveTab("details")}
              type="button"
            >
              Detailed comparison
            </button>
          </div>
          <button
            className="gsc-clear"
            type="button"
            onClick={() => setSelected(["ppf", "scss", "nsc"])}
          >
            <X size={13} /> Reset comparison
          </button>
        </div>

        {selected.length < 2 ? (
          <div className="gsc-empty">
            <CircleHelp size={22} />
            <p>Select at least two schemes to compare them.</p>
          </div>
        ) : activeTab === "overview" ? (
          <div className="gsc-compare-grid">
            {selectedSchemes.map((scheme, index) => (
              <article
                className="gsc-compare-card"
                key={scheme.id}
                style={{
                  "--scheme-color": scheme.color,
                  "--rate-width": `${(scheme.rateValue / 10) * 100}%`,
                  animationDelay: `${index * 100}ms`,
                } as React.CSSProperties}
              >
                <div className="gsc-card-head">
                  <div>
                    <small>{scheme.short} / SAVINGS SCHEME</small>
                    <h3>{scheme.name}</h3>
                  </div>
                  <span className="gsc-badge">{scheme.badge}</span>
                </div>

                <div className="gsc-big-rate">
                  {scheme.rate}<span>PER ANNUM</span>
                </div>
                <div className="gsc-rate-track"><span /></div>

                <div className="gsc-card-info">
                  <div>
                    <div className="gsc-info-label">Tenure</div>
                    <div className="gsc-info-value">{scheme.tenure}</div>
                  </div>
                  <div>
                    <div className="gsc-info-label">Interest payout</div>
                    <div className="gsc-info-value">{scheme.interest}</div>
                  </div>
                  <div>
                    <div className="gsc-info-label">Minimum deposit</div>
                    <div className="gsc-info-value">{scheme.minimum}</div>
                  </div>
                  <div>
                    <div className="gsc-info-label">Maximum deposit</div>
                    <div className="gsc-info-value">{scheme.maximum}</div>
                  </div>
                  <div>
                    <div className="gsc-info-label">Suitable for</div>
                    <div className="gsc-info-value">{scheme.audience}</div>
                  </div>
                  <div>
                    <div className="gsc-info-label">Liquidity</div>
                    <div className="gsc-info-value">{scheme.liquidity}</div>
                  </div>
                </div>
                <p className="gsc-card-description">{scheme.description}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="gsc-table-wrap">
            <table className="gsc-table">
              <thead>
                <tr>
                  <th>FEATURE</th>
                  {selectedSchemes.map((scheme) => (
                    <th key={scheme.id}>{scheme.short}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Scheme", (s: Scheme) => s.name],
                  ["Interest rate", (s: Scheme) => `${s.rate} p.a.`],
                  ["Tenure / maturity", (s: Scheme) => s.tenure],
                  ["Interest structure", (s: Scheme) => s.interest],
                  ["Minimum investment", (s: Scheme) => s.minimum],
                  ["Maximum investment", (s: Scheme) => s.maximum],
                  ["Tax treatment", (s: Scheme) => s.tax],
                  ["Liquidity / withdrawal", (s: Scheme) => s.liquidity],
                  ["Designed for", (s: Scheme) => s.audience],
                ].map(([label, getter]) => (
                  <tr key={label as string}>
                    <td>{label as string}</td>
                    {selectedSchemes.map((scheme) => (
                      <td key={scheme.id}>
                        {(getter as (s: Scheme) => string)(scheme)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="gsc-insight">
          <div className="gsc-insight-icon"><ShieldCheck size={19} /></div>
          <div>
            <strong>Compare the purpose, not just the percentage.</strong>
            <p>
              A higher interest rate does not automatically make a scheme the
              right choice. Check eligibility, investment limits, withdrawal
              rules, tax treatment and when you need the money.
            </p>
          </div>
        </div>

        <div className="gsc-sources">
          <a className="gsc-source" href={officialRates} target="_blank" rel="noreferrer">
            <BadgeCheck size={15} /> National Savings Institute – Interest rates <ExternalLink size={12} />
          </a>
          <a className="gsc-source" href={officialSchemes} target="_blank" rel="noreferrer">
            <Landmark size={15} /> India Post – Savings schemes <ExternalLink size={12} />
          </a>
        </div>

        <p className="gsc-footnote">
          <strong>Important:</strong> Interest rates shown are the published
          rates reflected in the official National Savings Institute / India
          Post scheme information available for the current displayed schedule.
          Rates may be revised by the Government of India. Always verify the
          applicable rate for your investment date using the official source
          before investing. Tax treatment depends on the applicable tax regime,
          eligibility and prevailing law. This comparator is for information
          and educational purposes, not investment or tax advice.
        </p>
      </div>
    </main>
  );
}
