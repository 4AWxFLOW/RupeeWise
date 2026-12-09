
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Baby,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Flower2,
  GraduationCap,
  Heart,
  IndianRupee,
  Leaf,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";

export const Route = createFileRoute(
  "/calculators/sukanya-samriddhi-calculator"
)({
  component: SukanyaSamriddhiCalculator,
});

const INTEREST_RATE = 8.2;
const DEPOSIT_YEARS = 15;
const MATURITY_YEARS = 21;

const money = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));

function SukanyaSamriddhiCalculator() {
  const [annualDeposit, setAnnualDeposit] = useState(50000);
  const [girlAge, setGirlAge] = useState(3);
  const [rate, setRate] = useState(INTEREST_RATE);
  const [showAllYears, setShowAllYears] = useState(false);

  const projection = useMemo(() => {
    let balance = 0;
    let totalDeposited = 0;

    const rows = [];

    for (let year = 1; year <= MATURITY_YEARS; year++) {
      const deposit = year <= DEPOSIT_YEARS ? annualDeposit : 0;

      // Illustrative model: annual deposit at the beginning of each year.
      balance += deposit;
      totalDeposited += deposit;

      const openingBalance = balance;
      const interest = openingBalance * (rate / 100);
      balance += interest;

      rows.push({
        year,
        age: girlAge + year,
        deposit,
        interest,
        totalDeposited,
        balance,
      });
    }

    return {
      rows,
      invested: totalDeposited,
      interest: balance - totalDeposited,
      maturity: balance,
    };
  }, [annualDeposit, girlAge, rate]);

  const chartRows = showAllYears
    ? projection.rows
    : projection.rows.filter((row) => row.year % 2 === 1 || row.year === 21);

  const maxBalance = projection.maturity || 1;

  return (
    <main className="ss-page">
      <style>{`
        .ss-page {
          --ss-bg: #101d19;
          --ss-green: #b8f08a;
          --ss-mint: #83dfc3;
          --ss-gold: #e9d39c;
          --ss-pink: #edb2c9;
          --ss-muted: #a3b5aa;
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          isolation: isolate;
          padding: 28px clamp(16px, 4vw, 58px) 70px;
          color: #f3f5ed;
          background:
            radial-gradient(ellipse at 10% 12%, rgba(95,176,119,.19), transparent 35%),
            radial-gradient(ellipse at 92% 28%, rgba(110,179,161,.15), transparent 34%),
            radial-gradient(ellipse at 50% 100%, rgba(192,160,102,.09), transparent 40%),
            var(--ss-bg);
        }
        .ss-page * { box-sizing: border-box; }
        .ss-shell { max-width: 1400px; margin: auto; }
        .ss-decoration {
          position: absolute; z-index: -1; pointer-events: none;
          border: 1px solid rgba(184,240,138,.12);
          border-radius: 50%;
          animation: ssFloat 12s ease-in-out infinite;
        }
        .ss-decoration.d1 { width: 480px; height: 480px; right: -260px; top: 260px; }
        .ss-decoration.d2 { width: 340px; height: 340px; right: -190px; top: 330px; animation-delay: -4s; }
        .ss-decoration.d3 { width: 220px; height: 220px; left: -150px; bottom: 120px; animation-delay: -7s; }
        .ss-leaves {
          position: absolute; z-index: -1; right: 4%; top: 180px;
          color: rgba(184,240,138,.10);
          transform: rotate(-25deg);
          animation: ssSway 7s ease-in-out infinite;
        }
        @keyframes ssFloat {
          0%,100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-18px) scale(1.035); }
        }
        @keyframes ssSway {
          0%,100% { transform: rotate(-25deg); }
          50% { transform: rotate(-10deg); }
        }
        @keyframes ssAppear {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes ssGlow {
          0%,100% { box-shadow: 0 0 0 0 rgba(184,240,138,.12); }
          50% { box-shadow: 0 0 0 10px rgba(184,240,138,0); }
        }
        @keyframes ssGrow {
          from { transform: scaleY(.05); }
          to { transform: scaleY(1); }
        }
        .ss-back {
          display: inline-flex; align-items: center; gap: 9px;
          color: #b8c8bd; text-decoration: none; font-size: 12px;
          transition: .2s;
        }
        .ss-back:hover { color: var(--ss-green); transform: translateX(-3px); }
        .ss-top {
          display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 14px; margin: 26px 0 34px;
        }
        .ss-status {
          display: inline-flex; align-items: center; gap: 8px;
          border: 1px solid rgba(184,240,138,.2);
          border-radius: 30px; padding: 9px 13px;
          color: #d2efb7; background: rgba(184,240,138,.06);
          font-size: 10px; letter-spacing: .12em; text-transform: uppercase;
          font-weight: 800;
        }
        .ss-status-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--ss-green); animation: ssGlow 2s infinite;
        }
        .ss-hero {
          position: relative; overflow: hidden;
          border: 1px solid rgba(221,239,217,.13);
          border-radius: 30px;
          padding: clamp(25px, 5vw, 58px);
          background: linear-gradient(120deg, rgba(255,255,255,.075), rgba(255,255,255,.018));
          backdrop-filter: blur(18px);
          animation: ssAppear .7s ease both;
        }
        .ss-hero:after {
          content: "✿";
          position: absolute; right: 5%; top: -45px;
          color: rgba(184,240,138,.09);
          font-size: clamp(190px, 28vw, 340px);
          line-height: 1;
          transform: rotate(-18deg);
          pointer-events: none;
        }
        .ss-eyebrow {
          display: flex; align-items: center; gap: 9px;
          color: var(--ss-green); font-size: 10px;
          letter-spacing: .2em; text-transform: uppercase;
          font-weight: 850; margin-bottom: 19px;
        }
        .ss-hero h1 {
          position: relative; z-index: 1;
          max-width: 760px; margin: 0;
          font-size: clamp(38px, 6vw, 72px);
          letter-spacing: -.06em; line-height: .98;
          font-weight: 850;
        }
        .ss-hero h1 span {
          color: transparent;
          background: linear-gradient(90deg, #b8f08a, #83dfc3, #e9d39c);
          -webkit-background-clip: text; background-clip: text;
        }
        .ss-hero p {
          position: relative; z-index: 1;
          max-width: 590px; color: #b3c4b8;
          font-size: 14px; line-height: 1.85; margin: 22px 0 0;
        }
        .ss-hero-tags { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 26px; position: relative; z-index: 1; }
        .ss-tag {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 9px 12px; border-radius: 9px;
          border: 1px solid rgba(255,255,255,.12);
          color: #d0ddd2; background: rgba(255,255,255,.04);
          font-size: 10px;
        }
        .ss-section { margin-top: 43px; animation: ssAppear .8s ease both; }
        .ss-heading { margin-bottom: 19px; }
        .ss-kicker {
          color: var(--ss-mint); text-transform: uppercase;
          font-size: 10px; letter-spacing: .2em; font-weight: 850;
          margin-bottom: 8px;
        }
        .ss-heading h2 {
          font-size: clamp(23px, 3vw, 31px);
          letter-spacing: -.045em; margin: 0; font-weight: 800;
        }
        .ss-heading p { color: var(--ss-muted); font-size: 12px; line-height: 1.7; margin: 8px 0 0; }
        .ss-main-grid {
          display: grid; grid-template-columns: minmax(0,1.05fr) minmax(340px,.95fr);
          gap: 17px; align-items: stretch;
        }
        .ss-panel {
          min-width: 0; padding: 23px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 20px;
          background: rgba(255,255,255,.035);
          backdrop-filter: blur(14px);
        }
        .ss-panel-title {
          display: flex; align-items: center; gap: 10px;
          font-size: 13px; font-weight: 800; margin-bottom: 22px;
        }
        .ss-panel-title svg { color: var(--ss-green); }
        .ss-field { margin-bottom: 23px; }
        .ss-field:last-child { margin-bottom: 0; }
        .ss-field-head {
          display: flex; justify-content: space-between; gap: 10px;
          align-items: center; margin-bottom: 11px;
        }
        .ss-field label { color: #d8e3d9; font-size: 12px; font-weight: 700; }
        .ss-field-value { color: var(--ss-green); font-size: 15px; font-weight: 850; }
        .ss-range {
          width: 100%; accent-color: #b8f08a;
          cursor: pointer; height: 5px;
        }
        .ss-range-labels {
          display: flex; justify-content: space-between;
          color: #82978a; font-size: 10px; margin-top: 8px;
        }
        .ss-number-wrap {
          display: flex; align-items: center; gap: 9px;
          border: 1px solid rgba(255,255,255,.14);
          border-radius: 11px; padding: 0 13px;
          background: rgba(0,0,0,.12);
        }
        .ss-number-wrap svg { color: var(--ss-gold); }
        .ss-number {
          width: 100%; min-width: 0; padding: 12px 0;
          color: #f6f5ed; background: transparent; border: 0;
          outline: 0; font-size: 15px; font-weight: 750;
        }
        .ss-number:focus { outline: none; }
        .ss-presets { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 10px; }
        .ss-preset {
          padding: 7px 10px; border-radius: 8px;
          border: 1px solid rgba(255,255,255,.12);
          background: rgba(255,255,255,.035);
          color: #b6c6b9; cursor: pointer; font-size: 10px;
          transition: .2s;
        }
        .ss-preset:hover, .ss-preset.active {
          color: #e7f5d7; border-color: rgba(184,240,138,.4);
          background: rgba(184,240,138,.09);
        }
        .ss-rate-box {
          display: flex; justify-content: space-between; align-items: center;
          gap: 12px; padding: 13px 14px;
          border: 1px solid rgba(184,240,138,.17);
          border-radius: 12px; background: rgba(184,240,138,.055);
        }
        .ss-rate-box span { color: #b4c6b8; font-size: 11px; }
        .ss-rate-box strong { color: var(--ss-green); font-size: 18px; }
        .ss-results {
          display: flex; flex-direction: column; justify-content: space-between;
          background:
            radial-gradient(ellipse at 100% 0%, rgba(184,240,138,.11), transparent 48%),
            rgba(255,255,255,.035);
        }
        .ss-result-label {
          color: #9eafa2; text-transform: uppercase;
          letter-spacing: .14em; font-size: 10px; font-weight: 800;
        }
        .ss-maturity {
          font-size: clamp(34px, 4.6vw, 51px);
          font-weight: 900; letter-spacing: -.06em;
          color: var(--ss-green); margin: 9px 0 5px;
          overflow-wrap: anywhere;
        }
        .ss-result-caption { color: #a6b8aa; font-size: 11px; line-height: 1.7; }
        .ss-result-divider { height: 1px; background: rgba(255,255,255,.1); margin: 22px 0; }
        .ss-stat-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .ss-stat {
          padding: 14px; border-radius: 12px;
          background: rgba(0,0,0,.13); border: 1px solid rgba(255,255,255,.075);
        }
        .ss-stat small {
          display: block; color: #91a497; font-size: 9px;
          text-transform: uppercase; letter-spacing: .1em;
        }
        .ss-stat strong { display: block; margin-top: 7px; font-size: 17px; color: #edf4e8; overflow-wrap: anywhere; }
        .ss-stat.interest strong { color: var(--ss-gold); }
        .ss-result-foot {
          display: flex; align-items: center; gap: 8px;
          color: #b6cbb2; font-size: 10px; margin-top: 20px;
        }
        .ss-result-foot svg { color: var(--ss-green); }
        .ss-chart-panel {
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 20px; padding: 23px;
          background: rgba(255,255,255,.035);
          backdrop-filter: blur(14px);
        }
        .ss-chart-head {
          display: flex; justify-content: space-between;
          align-items: center; gap: 12px; flex-wrap: wrap;
          margin-bottom: 24px;
        }
        .ss-chart-head strong { font-size: 13px; }
        .ss-chart-head button {
          border: 1px solid rgba(255,255,255,.13);
          background: rgba(255,255,255,.04);
          color: #c7d5c9; padding: 8px 11px;
          border-radius: 8px; cursor: pointer; font-size: 10px;
        }
        .ss-chart {
          display: flex; align-items: end; gap: clamp(5px, 1.2vw, 14px);
          height: 230px; padding: 12px 2px 0;
          border-bottom: 1px solid rgba(255,255,255,.12);
        }
        .ss-bar-column {
          flex: 1; min-width: 0; height: 100%;
          display: flex; flex-direction: column;
          align-items: center; justify-content: end; gap: 8px;
        }
        .ss-bar-value {
          color: #b4c7b6; font-size: 8px;
          white-space: nowrap; transform: rotate(-38deg);
          transform-origin: center;
        }
        .ss-bar {
          position: relative; width: 100%; max-width: 39px;
          min-height: 3px; border-radius: 7px 7px 2px 2px;
          background: linear-gradient(to top, #477c5d, #b8f08a);
          transform-origin: bottom;
          animation: ssGrow .8s ease both;
          box-shadow: 0 0 18px rgba(184,240,138,.09);
        }
        .ss-bar.deposit-period {
          background: linear-gradient(to top, #3c766a, #83dfc3);
        }
        .ss-bar.final {
          background: linear-gradient(to top, #a28a54, #f0d69c);
          box-shadow: 0 0 20px rgba(233,211,156,.2);
        }
        .ss-bar-year { color: #82968a; font-size: 9px; }
        .ss-chart-legend { display: flex; flex-wrap: wrap; gap: 17px; margin-top: 18px; }
        .ss-legend {
          display: inline-flex; align-items: center; gap: 7px;
          color: #9caf9f; font-size: 10px;
        }
        .ss-legend-dot { width: 8px; height: 8px; border-radius: 3px; background: #83dfc3; }
        .ss-legend-dot.final { background: #e9d39c; }
        .ss-table-wrap { overflow-x: auto; }
        .ss-table {
          width: 100%; border-collapse: collapse; min-width: 560px;
          text-align: left;
        }
        .ss-table th, .ss-table td {
          padding: 13px 15px; border-bottom: 1px solid rgba(255,255,255,.075);
          font-size: 11px;
        }
        .ss-table th {
          color: #9eb0a2; font-size: 9px;
          text-transform: uppercase; letter-spacing: .1em;
        }
        .ss-table td { color: #d4e0d5; }
        .ss-table td:last-child { color: var(--ss-green); font-weight: 800; }
        .ss-table tr:last-child td { border-bottom: 0; }
        .ss-info-grid {
          display: grid; grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 13px;
        }
        .ss-info-card {
          padding: 19px; border: 1px solid rgba(255,255,255,.11);
          border-radius: 16px; background: rgba(255,255,255,.03);
          transition: transform .25s, background .25s;
        }
        .ss-info-card:hover { transform: translateY(-4px); background: rgba(255,255,255,.055); }
        .ss-info-icon {
          width: 36px; height: 36px; display: grid; place-items: center;
          border-radius: 11px; background: rgba(184,240,138,.09);
          color: var(--ss-green); margin-bottom: 14px;
        }
        .ss-info-card h3 { font-size: 13px; margin: 0 0 8px; }
        .ss-info-card p { color: #9fb0a3; font-size: 11px; line-height: 1.7; margin: 0; }
        .ss-tax {
          padding: 20px; border: 1px solid rgba(233,211,156,.18);
          border-radius: 17px; background: rgba(233,211,156,.045);
          display: flex; align-items: flex-start; gap: 13px;
          color: #d6caa9; font-size: 11px; line-height: 1.8;
        }
        .ss-tax svg { flex: 0 0 auto; color: var(--ss-gold); }
        .ss-official {
          display: flex; justify-content: space-between;
          align-items: center; flex-wrap: wrap; gap: 16px;
          padding: 21px; border: 1px solid rgba(184,240,138,.18);
          border-radius: 17px; background: rgba(184,240,138,.045);
        }
        .ss-official-left { display: flex; align-items: center; gap: 12px; }
        .ss-official-icon {
          width: 42px; height: 42px; display: grid; place-items: center;
          border-radius: 12px; color: var(--ss-green);
          background: rgba(184,240,138,.1);
        }
        .ss-official strong { display: block; font-size: 12px; }
        .ss-official small { display: block; color: #9eaf9f; margin-top: 5px; font-size: 10px; }
        .ss-official a {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 11px 14px; border-radius: 9px;
          background: var(--ss-green); color: #152319;
          font-weight: 850; font-size: 10px; text-decoration: none;
          transition: transform .2s;
        }
        .ss-official a:hover { transform: translateY(-2px); }
        .ss-footer {
          display: flex; justify-content: space-between;
          flex-wrap: wrap; gap: 12px; color: #73877a;
          font-size: 9px; margin-top: 27px;
        }
        @media(max-width: 900px) {
          .ss-main-grid { grid-template-columns: 1fr; }
          .ss-info-grid { grid-template-columns: 1fr; }
        }
        @media(max-width: 600px) {
          .ss-page { padding: 20px 13px 45px; }
          .ss-hero { border-radius: 21px; }
          .ss-panel, .ss-chart-panel { padding: 17px; }
          .ss-maturity { font-size: 37px; }
          .ss-chart { height: 190px; }
          .ss-bar-value { display: none; }
          .ss-stat strong { font-size: 15px; }
        }
        @media(prefers-reduced-motion: reduce) {
          .ss-page *, .ss-page *:before, .ss-page *:after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="ss-decoration d1" />
      <div className="ss-decoration d2" />
      <div className="ss-decoration d3" />
      <Flower2 className="ss-leaves" size={190} strokeWidth={0.6} />

      <div className="ss-shell">
        <div className="ss-top">
          <Link to="/calculators/government-savings" className="ss-back">
            <ArrowLeft size={15} />
            Back to Government Savings
          </Link>
          <div className="ss-status">
            <span className="ss-status-dot" />
            Government-backed savings
          </div>
        </div>

        <section className="ss-hero">
          <div className="ss-eyebrow">
            <Flower2 size={15} />
            RupeeWise / Future for her
          </div>
          <h1>
            Plant a little.
            <br />
            <span>Grow a future.</span>
          </h1>
          <p>
            Plan your daughter's long-term savings with Sukanya Samriddhi
            Yojana. Explore your contribution, estimated maturity value and
            how the investment can grow over 21 years.
          </p>
          <div className="ss-hero-tags">
            <span className="ss-tag"><ShieldCheck size={13} /> Government-backed</span>
            <span className="ss-tag"><Heart size={13} /> Designed for girl children</span>
            <span className="ss-tag"><TrendingUp size={13} /> Long-term compounding</span>
          </div>
        </section>

        <section className="ss-section">
          <div className="ss-heading">
            <div className="ss-kicker">01 / Your savings plan</div>
            <h2>Build her future, one deposit at a time.</h2>
            <p>Adjust the details below to see an illustrative projection.</p>
          </div>

          <div className="ss-main-grid">
            <div className="ss-panel">
              <div className="ss-panel-title">
                <Calculator size={17} />
                Set your contribution
              </div>

              <div className="ss-field">
                <div className="ss-field-head">
                  <label htmlFor="ss-deposit">Annual contribution</label>
                  <span className="ss-field-value">{money(annualDeposit)}</span>
                </div>
                <div className="ss-number-wrap">
                  <IndianRupee size={17} />
                  <input
                    id="ss-deposit"
                    className="ss-number"
                    type="number"
                    min={250}
                    max={150000}
                    step={250}
                    value={annualDeposit}
                    onChange={(event) =>
                      setAnnualDeposit(
                        Math.min(150000, Math.max(250, Number(event.target.value) || 250))
                      )
                    }
                  />
                </div>
                <div className="ss-presets">
                  {[25000, 50000, 100000, 150000].map((amount) => (
                    <button
                      type="button"
                      key={amount}
                      className={`ss-preset ${annualDeposit === amount ? "active" : ""}`}
                      onClick={() => setAnnualDeposit(amount)}
                    >
                      {amount === 150000 ? "Maximum" : money(amount)}
                    </button>
                  ))}
                </div>
                <div className="ss-range-labels">
                  <span>Minimum ₹250</span>
                  <span>Maximum ₹1,50,000 / year</span>
                </div>
              </div>

              <div className="ss-field">
                <div className="ss-field-head">
                  <label htmlFor="ss-age">Girl child's age at account opening</label>
                  <span className="ss-field-value">{girlAge} years</span>
                </div>
                <input
                  id="ss-age"
                  className="ss-range"
                  type="range"
                  min={0}
                  max={9}
                  step={1}
                  value={girlAge}
                  onChange={(event) => setGirlAge(Number(event.target.value))}
                />
                <div className="ss-range-labels">
                  <span>Newborn · 0</span>
                  <span>9 years</span>
                </div>
              </div>

              <div className="ss-field">
                <div className="ss-field-head">
                  <label htmlFor="ss-rate">Assumed annual interest rate</label>
                  <span className="ss-field-value">{rate.toFixed(2)}%</span>
                </div>
                <input
                  id="ss-rate"
                  className="ss-range"
                  type="range"
                  min={5}
                  max={10}
                  step={0.05}
                  value={rate}
                  onChange={(event) => setRate(Number(event.target.value))}
                />
                <div className="ss-range-labels">
                  <span>5%</span>
                  <span>10%</span>
                </div>
                <div className="ss-rate-box" style={{ marginTop: 13 }}>
                  <span>India Post listed rate</span>
                  <strong>8.20% p.a.</strong>
                </div>
                <div className="ss-range-labels">
                  <span>Rates are subject to government revision.</span>
                </div>
              </div>

              <div className="ss-field">
                <div className="ss-field-head">
                  <label>Deposit and maturity timeline</label>
                </div>
                <div className="ss-rate-box">
                  <span>Deposit period · 15 years</span>
                  <strong>21 years maturity</strong>
                </div>
              </div>
            </div>

            <div className="ss-panel ss-results">
              <div>
                <div className="ss-panel-title">
                  <Sparkles size={17} />
                  Your estimated outcome
                </div>
                <div className="ss-result-label">Estimated maturity value</div>
                <div className="ss-maturity">{money(projection.maturity)}</div>
                <div className="ss-result-caption">
                  After 21 years from opening, when the account holder is
                  approximately {girlAge + MATURITY_YEARS} years old.
                </div>
                <div className="ss-result-divider" />
                <div className="ss-stat-grid">
                  <div className="ss-stat">
                    <small>Total amount invested</small>
                    <strong>{money(projection.invested)}</strong>
                  </div>
                  <div className="ss-stat interest">
                    <small>Estimated interest</small>
                    <strong>{money(projection.interest)}</strong>
                  </div>
                  <div className="ss-stat">
                    <small>Yearly contribution</small>
                    <strong>{money(annualDeposit)}</strong>
                  </div>
                  <div className="ss-stat">
                    <small>Contribution duration</small>
                    <strong>15 years</strong>
                  </div>
                </div>
              </div>
              <div className="ss-result-foot">
                <CheckCircle2 size={15} />
                Projection recalculates automatically when you change inputs.
              </div>
            </div>
          </div>
        </section>

        <section className="ss-section">
          <div className="ss-heading">
            <div className="ss-kicker">02 / The growth journey</div>
            <h2>Watch her savings grow.</h2>
            <p>Illustrative account balance at the end of each selected year.</p>
          </div>

          <div className="ss-chart-panel">
            <div className="ss-chart-head">
              <strong>Projected balance over 21 years</strong>
              <button type="button" onClick={() => setShowAllYears(!showAllYears)}>
                {showAllYears ? "Show fewer years" : "Show all 21 years"}
              </button>
            </div>
            <div className="ss-chart">
              {chartRows.map((row) => (
                <div className="ss-bar-column" key={row.year}>
                  <div className="ss-bar-value">
                    {row.balance >= 100000
                      ? `₹${(row.balance / 100000).toFixed(1)}L`
                      : `₹${Math.round(row.balance / 1000)}k`}
                  </div>
                  <div
                    className={`ss-bar ${
                      row.year === 21
                        ? "final"
                        : row.year <= DEPOSIT_YEARS
                          ? "deposit-period"
                          : ""
                    }`}
                    style={{
                      height: `${Math.max(3, (row.balance / maxBalance) * 100)}%`,
                    }}
                    title={`Year ${row.year}: ${money(row.balance)}`}
                  />
                  <span className="ss-bar-year">{row.year}</span>
                </div>
              ))}
            </div>
            <div className="ss-chart-legend">
              <span className="ss-legend"><span className="ss-legend-dot" /> Contribution years</span>
              <span className="ss-legend"><span className="ss-legend-dot final" /> Maturity year</span>
            </div>
          </div>
        </section>

        <section className="ss-section">
          <div className="ss-heading">
            <div className="ss-kicker">03 / Year-wise breakdown</div>
            <h2>Every year, accounted for.</h2>
            <p>See when deposits stop and compounding continues.</p>
          </div>

          <div className="ss-panel">
            <div className="ss-table-wrap">
              <table className="ss-table">
                <thead>
                  <tr>
                    <th>Account year</th>
                    <th>Girl's age</th>
                    <th>Deposit</th>
                    <th>Illustrative interest</th>
                    <th>Closing balance</th>
                  </tr>
                </thead>
                <tbody>
                  {projection.rows.map((row) => (
                    <tr key={row.year}>
                      <td>Year {row.year}</td>
                      <td>{row.age} years</td>
                      <td>{row.deposit ? money(row.deposit) : "—"}</td>
                      <td>{money(row.interest)}</td>
                      <td>{money(row.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="ss-section">
          <div className="ss-heading">
            <div className="ss-kicker">04 / Know the scheme</div>
            <h2>Important things to know.</h2>
          </div>

          <div className="ss-info-grid">
            <div className="ss-info-card">
              <div className="ss-info-icon"><Baby size={18} /></div>
              <h3>Who can open it?</h3>
              <p>
                A guardian can open an account in the name of a girl child
                who has not attained 10 years of age, subject to scheme rules.
              </p>
            </div>
            <div className="ss-info-card">
              <div className="ss-info-icon"><Wallet size={18} /></div>
              <h3>Deposit limits</h3>
              <p>
                Minimum ₹250 and maximum ₹1.5 lakh in a financial year.
                Deposits are required for the first 15 years.
              </p>
            </div>
            <div className="ss-info-card">
              <div className="ss-info-icon"><GraduationCap size={18} /></div>
              <h3>Education withdrawal</h3>
              <p>
                Up to 50% of the eligible balance may be withdrawn for
                education after the account holder turns 18 or passes
                Class 10, whichever is earlier, subject to conditions.
              </p>
            </div>
          </div>
        </section>

        <section className="ss-section">
          <div className="ss-tax">
            <ShieldCheck size={19} />
            <div>
              <strong>Tax treatment:</strong> Eligible deposits qualify for
              deduction under Section 80C, subject to applicable conditions
              and tax regime. Interest and maturity proceeds are tax-exempt
              under the scheme's applicable provisions. Confirm current tax
              treatment with the latest rules before filing.
            </div>
          </div>
        </section>

        <section className="ss-section">
          <div className="ss-official">
            <div className="ss-official-left">
              <div className="ss-official-icon"><LockKeyhole size={19} /></div>
              <div>
                <strong>Read the official Sukanya Samriddhi rules</strong>
                <small>Eligibility, deposits, interest and withdrawal conditions</small>
              </div>
            </div>
            <a
              href="https://www.nsiindia.gov.in/writereaddata/SchemeRules/SukanyaSamriddhiAccountSchemeRule.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Official scheme rules <ArrowUpRight size={14} />
            </a>
          </div>
        </section>

        <footer className="ss-footer">
          <span>RUPEEWISE / SUKANYA SAMRIDDHI CALCULATOR</span>
          <span>Illustrative estimate · Not a guaranteed maturity quote</span>
        </footer>
      </div>
    </main>
  );
}
