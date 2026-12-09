
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  BadgeIndianRupee,
  Banknote,
  BookOpen,
  Calculator,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Coins,
  Crown,
  FileCheck2,
  Flower2,
  Landmark,
  LockKeyhole,
  PiggyBank,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  Wheat,
  type LucideIcon,
} from "lucide-react";

export const Route = createFileRoute("/calculators/government-savings")({
  component: GovernmentSavingsPage,
});

type SavingsTool = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  category: string;
  tag: string;
  visual: string;
};

const tools: SavingsTool[] = [
  {
    number: "01",
    title: "Government Scheme Comparator",
    description:
      "Compare government-backed savings schemes, interest structures, lock-in periods and tax benefits in one place.",
    icon: ScaleIcon,
    accent: "#D94683",
    category: "Compare",
    tag: "Smart comparison",
    visual: "compare",
  },
  {
    number: "02",
    title: "Sukanya Samriddhi Calculator",
    description:
      "Estimate the maturity value of your Sukanya Samriddhi account and plan long-term savings.",
    icon: Flower2,
    accent: "#B8F34A",
    category: "For daughters",
    tag: "Long-term savings",
    visual: "flower",
  },
  {
    number: "03",
    title: "Senior Citizens Savings Calculator",
    description:
      "Calculate potential returns and quarterly interest from the Senior Citizens Savings Scheme.",
    icon: Crown,
    accent: "#D9A6FF",
    category: "Retirement",
    tag: "SCSS",
    visual: "senior",
  },
  {
    number: "04",
    title: "NSC Calculator",
    description:
      "Calculate National Savings Certificate maturity value and understand its investment benefits.",
    icon: FileCheck2,
    accent: "#F4A261",
    category: "Fixed savings",
    tag: "NSC",
    visual: "nsc",
  },
  {
    number: "05",
    title: "Kisan Vikas Patra Calculator",
    description:
      "Explore how your investment can grow under the Kisan Vikas Patra savings scheme.",
    icon: Wheat,
    accent: "#B8F34A",
    category: "Government backed",
    tag: "KVP",
    visual: "kisan",
  },
  {
    number: "06",
    title: "Monthly Income Scheme Calculator",
    description:
      "Estimate monthly interest income from the Post Office Monthly Income Scheme.",
    icon: CalendarDays,
    accent: "#69D9E8",
    category: "Monthly income",
    tag: "Post Office MIS",
    visual: "monthly",
  },
  {
    number: "07",
    title: "Post Office Time Deposit Calculator",
    description:
      "Estimate returns across different Post Office Time Deposit investment periods.",
    icon: LockKeyhole,
    accent: "#D94683",
    category: "Time deposits",
    tag: "Fixed deposit",
    visual: "deposit",
  },
  {
    number: "08",
    title: "Government Savings Tax Planner",
    description:
      "Understand applicable tax benefits, taxable interest and deductions across eligible schemes.",
    icon: ShieldCheck,
    accent: "#A6E66A",
    category: "Tax planning",
    tag: "Tax awareness",
    visual: "tax",
  },
];

function ScaleIcon({ size = 24, ...props }: React.ComponentProps<LucideIcon>) {
  return <BadgeIndianRupee size={size} {...props} />;
}

function ToolArtwork({
  tool,
  index,
}: {
  tool: SavingsTool;
  index: number;
}) {
  const Icon = tool.icon;

  return (
    <div className={`gs-art gs-art-${tool.visual}`}>
      <div className="gs-art-orbit gs-orbit-one" />
      <div className="gs-art-orbit gs-orbit-two" />
      <div className="gs-art-core">
        <Icon size={31} strokeWidth={1.5} />
      </div>
      <span className="gs-art-dot gs-dot-one" />
      <span className="gs-art-dot gs-dot-two" />
      <span className="gs-art-number">{String(index + 1).padStart(2, "0")}</span>
    </div>
  );
}

function GovernmentSavingsPage() {
  return (
    <main className="gs-page">
      <style>{`
        .gs-page {
          --gs-bg: #21152F;
          --gs-pink: #D94683;
          --gs-lime: #B8F34A;
          --gs-black: #171B24;
          min-height: 100vh;
          margin: -1px;
          padding: 34px clamp(18px, 4vw, 58px) 70px;
          color: #F8F1FA;
          background:
            radial-gradient(ellipse at 12% 9%, rgba(217,70,131,.19), transparent 31%),
            radial-gradient(ellipse at 88% 27%, rgba(184,243,74,.09), transparent 28%),
            radial-gradient(ellipse at 50% 82%, rgba(125,70,170,.15), transparent 40%),
            #21152F;
          position: relative;
          overflow: hidden;
          isolation: isolate;
        }

        .gs-page * { box-sizing: border-box; }

        .gs-page::before,
        .gs-page::after {
          content: "";
          position: absolute;
          pointer-events: none;
          z-index: -1;
          border: 1px solid rgba(217,70,131,.12);
          border-radius: 50%;
        }

        .gs-page::before {
          width: 520px;
          height: 520px;
          top: 130px;
          right: -260px;
          animation: gs-drift 18s ease-in-out infinite alternate;
        }

        .gs-page::after {
          width: 380px;
          height: 380px;
          left: -220px;
          top: 760px;
          border-color: rgba(184,243,74,.12);
          animation: gs-drift 15s ease-in-out infinite alternate-reverse;
        }

        .gs-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: -1;
        }

        .gs-particle {
          position: absolute;
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--gs-lime);
          opacity: .5;
          box-shadow: 0 0 15px var(--gs-lime);
          animation: gs-float 9s ease-in-out infinite;
        }

        .gs-particle:nth-child(1) { left: 8%; top: 15%; }
        .gs-particle:nth-child(2) { left: 78%; top: 11%; animation-delay: -2s; background: var(--gs-pink); }
        .gs-particle:nth-child(3) { left: 91%; top: 48%; animation-delay: -4s; }
        .gs-particle:nth-child(4) { left: 17%; top: 67%; animation-delay: -1s; background: var(--gs-pink); }
        .gs-particle:nth-child(5) { left: 63%; top: 83%; animation-delay: -5s; }
        .gs-particle:nth-child(6) { left: 43%; top: 32%; animation-delay: -3s; background: var(--gs-pink); }

        .gs-container { max-width: 1320px; margin: 0 auto; }

        .gs-topline {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 56px;
          animation: gs-enter .7s ease both;
        }

        .gs-breadcrumb {
          display: flex;
          align-items: center;
          gap: 9px;
          color: rgba(248,241,250,.55);
          font-size: 12px;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .gs-breadcrumb strong { color: var(--gs-lime); font-weight: 700; }

        .gs-live {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          border: 1px solid rgba(184,243,74,.3);
          padding: 9px 13px;
          color: var(--gs-lime);
          font-size: 11px;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        .gs-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--gs-lime);
          box-shadow: 0 0 12px var(--gs-lime);
          animation: gs-pulse 1.8s infinite;
        }

        .gs-hero {
          min-height: 390px;
          display: grid;
          grid-template-columns: 1.15fr .85fr;
          align-items: center;
          gap: 30px;
          position: relative;
          padding: 18px 0 60px;
        }

        .gs-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--gs-lime);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .19em;
          text-transform: uppercase;
          margin-bottom: 22px;
        }

        .gs-eyebrow-line {
          width: 34px;
          height: 1px;
          background: var(--gs-lime);
        }

        .gs-heading {
          max-width: 760px;
          margin: 0;
          font-size: clamp(42px, 6.4vw, 82px);
          line-height: .99;
          letter-spacing: -.065em;
          font-weight: 850;
        }

        .gs-heading span {
          color: var(--gs-pink);
          display: block;
          text-shadow: 0 0 35px rgba(217,70,131,.25);
        }

        .gs-hero-copy {
          max-width: 590px;
          margin-top: 25px;
          color: rgba(248,241,250,.68);
          font-size: 15px;
          line-height: 1.85;
        }

        .gs-hero-note {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 28px;
          color: rgba(248,241,250,.8);
          font-size: 12px;
        }

        .gs-hero-note svg { color: var(--gs-lime); }

        .gs-hero-visual {
          min-height: 330px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .gs-big-orbit {
          position: absolute;
          width: 290px;
          height: 290px;
          border: 1px solid rgba(217,70,131,.35);
          border-radius: 50%;
          animation: gs-spin 24s linear infinite;
        }

        .gs-big-orbit::before,
        .gs-big-orbit::after {
          content: "";
          position: absolute;
          border-radius: 50%;
        }

        .gs-big-orbit::before {
          width: 12px;
          height: 12px;
          top: 34px;
          left: 38px;
          background: var(--gs-lime);
          box-shadow: 0 0 22px var(--gs-lime);
        }

        .gs-big-orbit::after {
          width: 8px;
          height: 8px;
          bottom: 25px;
          right: 55px;
          background: var(--gs-pink);
          box-shadow: 0 0 20px var(--gs-pink);
        }

        .gs-inner-orbit {
          position: absolute;
          width: 210px;
          height: 210px;
          border: 1px dashed rgba(184,243,74,.4);
          border-radius: 50%;
          animation: gs-spin 18s linear infinite reverse;
        }

        .gs-hero-coin {
          width: 130px;
          height: 130px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: var(--gs-lime);
          background: radial-gradient(circle at 35% 25%, rgba(217,70,131,.3), rgba(33,21,47,.4) 68%);
          border: 1px solid rgba(184,243,74,.55);
          box-shadow: 0 0 70px rgba(217,70,131,.18), inset 0 0 35px rgba(184,243,74,.08);
          animation: gs-hover 4s ease-in-out infinite;
        }

        .gs-hero-coin svg { filter: drop-shadow(0 0 13px rgba(184,243,74,.6)); }

        .gs-visual-label {
          position: absolute;
          bottom: 0;
          color: rgba(248,241,250,.45);
          font-size: 10px;
          letter-spacing: .22em;
          text-transform: uppercase;
        }

        .gs-divider {
          height: 1px;
          width: 100%;
          background: linear-gradient(90deg, transparent, rgba(217,70,131,.55), rgba(184,243,74,.3), transparent);
          margin: 12px 0 55px;
        }

        .gs-section-head {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 30px;
        }

        .gs-section-kicker {
          color: var(--gs-pink);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .2em;
          text-transform: uppercase;
          margin-bottom: 12px;
        }

        .gs-section-title {
          font-size: clamp(27px, 3.4vw, 40px);
          line-height: 1.1;
          letter-spacing: -.04em;
          margin: 0;
          font-weight: 800;
        }

        .gs-section-desc {
          margin: 10px 0 0;
          color: rgba(248,241,250,.55);
          font-size: 13px;
          line-height: 1.7;
        }

        .gs-count {
          color: var(--gs-lime);
          font-size: 12px;
          letter-spacing: .12em;
          white-space: nowrap;
        }

        .gs-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 34px 24px;
        }

        .gs-card {
          --card-accent: var(--gs-pink);
          position: relative;
          min-width: 0;
          padding: 0 0 22px;
          border: 0;
          border-bottom: 1px solid rgba(248,241,250,.17);
          background: transparent;
          transition: transform .35s ease, border-color .35s ease;
          animation: gs-enter .65s ease both;
        }

        .gs-card:nth-child(2) { animation-delay: .06s; }
        .gs-card:nth-child(3) { animation-delay: .12s; }
        .gs-card:nth-child(4) { animation-delay: .18s; }
        .gs-card:nth-child(5) { animation-delay: .24s; }
        .gs-card:nth-child(6) { animation-delay: .3s; }
        .gs-card:nth-child(7) { animation-delay: .36s; }
        .gs-card:nth-child(8) { animation-delay: .42s; }

        .gs-card:hover {
          transform: translateY(-7px);
          border-color: var(--card-accent);
        }

        .gs-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 20px;
        }

        .gs-card-number {
          color: rgba(248,241,250,.38);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .15em;
        }

        .gs-tag {
          color: var(--card-accent);
          border: 1px solid color-mix(in srgb, var(--card-accent) 40%, transparent);
          padding: 6px 8px;
          font-size: 9px;
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .gs-art {
          height: 155px;
          position: relative;
          display: grid;
          place-items: center;
          margin-bottom: 22px;
          overflow: hidden;
          background: transparent;
        }

        .gs-art::before {
          content: "";
          position: absolute;
          width: 140px;
          height: 140px;
          border-radius: 50%;
          background: radial-gradient(circle, color-mix(in srgb, var(--card-accent) 17%, transparent), transparent 70%);
          opacity: .8;
          transition: transform .5s ease;
        }

        .gs-card:hover .gs-art::before { transform: scale(1.3); }

        .gs-art-orbit {
          position: absolute;
          width: 112px;
          height: 112px;
          border: 1px solid color-mix(in srgb, var(--card-accent) 50%, transparent);
          border-radius: 50%;
          transition: transform .6s ease;
        }

        .gs-orbit-one { transform: rotate(35deg) scaleX(1.25); }
        .gs-orbit-two {
          width: 88px;
          height: 88px;
          border-style: dashed;
          transform: rotate(-40deg) scaleX(1.35);
          opacity: .55;
        }

        .gs-card:hover .gs-orbit-one { transform: rotate(75deg) scaleX(1.3); }
        .gs-card:hover .gs-orbit-two { transform: rotate(-75deg) scaleX(1.4); }

        .gs-art-core {
          position: relative;
          z-index: 1;
          width: 66px;
          height: 66px;
          display: grid;
          place-items: center;
          color: var(--card-accent);
          border: 1px solid color-mix(in srgb, var(--card-accent) 65%, transparent);
          border-radius: 20px;
          transform: rotate(-8deg);
          background: transparent;
          box-shadow: 0 0 28px color-mix(in srgb, var(--card-accent) 16%, transparent);
          transition: transform .4s ease;
        }

        .gs-card:hover .gs-art-core { transform: rotate(0deg) scale(1.1); }

        .gs-art-dot {
          position: absolute;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--card-accent);
          box-shadow: 0 0 14px var(--card-accent);
        }

        .gs-dot-one { top: 25px; right: 25%; }
        .gs-dot-two { bottom: 27px; left: 25%; width: 5px; height: 5px; opacity: .7; }

        .gs-art-number {
          position: absolute;
          right: 5px;
          bottom: 3px;
          font-size: 10px;
          letter-spacing: .14em;
          color: rgba(248,241,250,.32);
        }

        .gs-art-flower .gs-art-core { border-radius: 50%; }
        .gs-art-senior .gs-art-core { transform: rotate(45deg); border-radius: 50%; }
        .gs-art-nsc .gs-art-core { border-radius: 8px; }
        .gs-art-kisan .gs-art-orbit-one { width: 90px; height: 120px; border-radius: 50%; }
        .gs-art-monthly .gs-art-core { border-radius: 50%; }
        .gs-art-deposit .gs-art-orbit-two { border-radius: 20px; }
        .gs-art-tax .gs-art-core { border-radius: 12px 12px 24px 24px; }

        .gs-category {
          color: var(--card-accent);
          font-size: 9px;
          letter-spacing: .16em;
          text-transform: uppercase;
          font-weight: 800;
          margin-bottom: 9px;
        }

        .gs-card h3 {
          margin: 0;
          font-size: 18px;
          line-height: 1.3;
          letter-spacing: -.025em;
          font-weight: 750;
          min-height: 47px;
        }

        .gs-card p {
          margin: 12px 0 20px;
          color: rgba(248,241,250,.57);
          font-size: 12px;
          line-height: 1.8;
          min-height: 66px;
        }

        .gs-coming {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          color: rgba(248,241,250,.8);
          font-size: 10px;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        .gs-coming span {
          display: inline-flex;
          align-items: center;
          gap: 7px;
        }

        .gs-coming svg { color: var(--card-accent); }

        .gs-info-band {
          margin-top: 82px;
          padding: 32px 0;
          border-top: 1px solid rgba(248,241,250,.16);
          border-bottom: 1px solid rgba(248,241,250,.16);
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }

        .gs-info-item {
          display: flex;
          align-items: flex-start;
          gap: 15px;
        }

        .gs-info-icon {
          flex: 0 0 42px;
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          color: var(--gs-lime);
          border: 1px solid rgba(184,243,74,.35);
          border-radius: 50%;
        }

        .gs-info-item h4 {
          margin: 2px 0 7px;
          font-size: 13px;
        }

        .gs-info-item p {
          margin: 0;
          color: rgba(248,241,250,.5);
          font-size: 11px;
          line-height: 1.7;
        }

        .gs-note {
          margin-top: 50px;
          display: flex;
          gap: 13px;
          align-items: flex-start;
          color: rgba(248,241,250,.42);
          font-size: 11px;
          line-height: 1.8;
        }

        .gs-note svg { flex: 0 0 auto; color: var(--gs-pink); margin-top: 2px; }

        .gs-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-top: 45px;
          padding-top: 20px;
          border-top: 1px solid rgba(248,241,250,.1);
          color: rgba(248,241,250,.35);
          font-size: 10px;
          letter-spacing: .08em;
        }

        .gs-footer-mark { color: var(--gs-lime); font-weight: 800; }

        @keyframes gs-float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: .25; }
          50% { transform: translateY(-35px) translateX(12px); opacity: .8; }
        }

        @keyframes gs-spin { to { transform: rotate(360deg); } }

        @keyframes gs-hover {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-12px) scale(1.04); }
        }

        @keyframes gs-pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 12px var(--gs-lime); }
          50% { opacity: .4; box-shadow: 0 0 3px var(--gs-lime); }
        }

        @keyframes gs-enter {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes gs-drift {
          from { transform: translate3d(0,0,0) rotate(0deg); }
          to { transform: translate3d(-25px,35px,0) rotate(15deg); }
        }

        @media (max-width: 1050px) {
          .gs-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .gs-hero { grid-template-columns: 1fr .7fr; }
        }

        @media (max-width: 700px) {
          .gs-page { padding: 22px 18px 50px; }
          .gs-topline { margin-bottom: 28px; }
          .gs-hero { grid-template-columns: 1fr; padding-top: 15px; }
          .gs-hero-visual { min-height: 260px; }
          .gs-big-orbit { width: 225px; height: 225px; }
          .gs-inner-orbit { width: 165px; height: 165px; }
          .gs-hero-coin { width: 105px; height: 105px; }
          .gs-section-head { align-items: flex-start; flex-direction: column; }
          .gs-grid { grid-template-columns: 1fr; gap: 32px; }
          .gs-art { height: 135px; }
          .gs-card h3, .gs-card p { min-height: 0; }
          .gs-info-band { grid-template-columns: 1fr; gap: 24px; margin-top: 55px; }
          .gs-footer { align-items: flex-start; flex-direction: column; }
          .gs-live { font-size: 9px; padding: 7px 9px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .gs-page *, .gs-page *::before, .gs-page *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="gs-particles" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, index) => (
          <span className="gs-particle" key={index} />
        ))}
      </div>

      <div className="gs-container">
        <div className="gs-topline">
          <div className="gs-breadcrumb">
            <span>Calculators</span>
            <ChevronRight size={12} />
            <strong>Government Savings</strong>
          </div>
          <div className="gs-live">
            <span className="gs-live-dot" />
            Savings hub
          </div>
        </div>

        <section className="gs-hero">
          <div>
            <div className="gs-eyebrow">
              <span className="gs-eyebrow-line" />
              Secure your tomorrow
            </div>

            <h1 className="gs-heading">
              Save with
              <span>confidence.</span>
            </h1>

            <p className="gs-hero-copy">
              Explore government-backed savings schemes, estimate your
              potential returns and make informed decisions for your
              financial future â€” all in one place.
            </p>

            <div className="gs-hero-note">
              <CheckCircle2 size={16} />
              <span>Explore 8 dedicated savings and planning tools</span>
            </div>
          </div>

          <div className="gs-hero-visual" aria-hidden="true">
            <div className="gs-big-orbit" />
            <div className="gs-inner-orbit" />
            <div className="gs-hero-coin">
              <Landmark size={58} strokeWidth={1.2} />
            </div>
            <span className="gs-visual-label">A more secure tomorrow</span>
          </div>
        </section>

        <div className="gs-divider" />

        <section>
          <div className="gs-section-head">
            <div>
              <div className="gs-section-kicker">Your savings toolkit</div>
              <h2 className="gs-section-title">Explore the schemes.</h2>
              <p className="gs-section-desc">
                Choose a calculator and understand your savings potential.
              </p>
            </div>
            <div className="gs-count">08 TOOLS / ONE PLACE</div>
          </div>

          <div className="gs-grid">
            {tools.map((tool, index) => {
  const Icon = tool.icon;

  const cardContent = (
    <>
      <div className="gs-card-top">
        <span className="gs-card-number">/{tool.number}</span>
        <span className="gs-tag">{tool.tag}</span>
      </div>

      <ToolArtwork tool={tool} index={index} />

      <div className="gs-category">{tool.category}</div>
      <h3>{tool.title}</h3>
      <p>{tool.description}</p>

      <div className="gs-coming">
        <span>
          <Icon size={14} />
          {tool.number === "01" ? "Open Comparator" : tool.number === "02" ? "Open Calculator" : tool.number === "03" || tool.number === "04" || tool.number === "05" || tool.number === "06" || tool.number === "07" || tool.number === "08" ? "Open Calculator" : "Coming soon"}
        </span>
        <ArrowRight size={15} />
      </div>
    </>
  );

  const cardStyle = {
    "--card-accent": tool.accent,
  } as React.CSSProperties;

  return tool.number === "01" || tool.number === "02" || tool.number === "03" || tool.number === "04" || tool.number === "05" || tool.number === "06" || tool.number === "07" || tool.number === "08" ? (
    <Link
      to={tool.number === "01" ? "/calculators/government-scheme-comparator" : tool.number === "02" ? "/calculators/sukanya-samriddhi-calculator" : tool.number === "03" ? "/calculators/senior-citizens-savings-calculator" : tool.number === "04" ? "/calculators/nsc-calculator" : tool.number === "05" ? "/calculators/kisan-vikas-patra-calculator" : tool.number === "06" ? "/calculators/monthly-income-scheme-calculator" : tool.number === "07" ? "/calculators/post-office-time-deposit-calculator" : "/calculators/government-savings-tax-planner"}
      className="gs-card"
      key={tool.number}
      style={{
        ...cardStyle,
        color: "inherit",
        textDecoration: "none",
      }}
    >
      {cardContent}
    </Link>
  ) : (
    <article
      className="gs-card"
      key={tool.number}
      style={cardStyle}
    >
      {cardContent}
    </article>
  );
})}
          </div>
        </section>

        <section className="gs-info-band">
          <div className="gs-info-item">
            <div className="gs-info-icon">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h4>Government-backed schemes</h4>
              <p>Explore eligible savings schemes and their features.</p>
            </div>
          </div>

          <div className="gs-info-item">
            <div className="gs-info-icon">
              <Calculator size={20} />
            </div>
            <div>
              <h4>Understand your returns</h4>
              <p>Estimate maturity values and income using calculators.</p>
            </div>
          </div>

          <div className="gs-info-item">
            <div className="gs-info-icon">
              <BookOpen size={20} />
            </div>
            <div>
              <h4>Make informed choices</h4>
              <p>Review scheme details before making an investment.</p>
            </div>
          </div>
        </section>

        <div className="gs-note">
          <Sparkles size={15} />
          <span>
            Interest rates, eligibility, tax treatment and scheme rules may
            change over time. Always verify the latest details through the
            official government or authorised provider before investing.
            RupeeWise provides estimates for educational purposes.
          </span>
        </div>

        <footer className="gs-footer">
          <span><span className="gs-footer-mark">RUPEEWISE</span> / GOVERNMENT SAVINGS</span>
          <span>PLAN SMARTER. SAVE BETTER.</span>
        </footer>
      </div>
    </main>
  );
}








