
import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Fuel,
  Gauge,
  MapPin,
  Route as RouteIcon,
  IndianRupee,
  Car,
  TrendingUp,
  RotateCcw,
  Zap,
  Clock3,
} from "lucide-react";

export const Route = createFileRoute("/calculators/fuel-cost-calculator")({
  component: FuelCostCalculator,
});

function FuelCostCalculator() {
  const [distance, setDistance] = useState(250);
  const [mileage, setMileage] = useState(18);
  const [fuelPrice, setFuelPrice] = useState(105);
  const [trips, setTrips] = useState(1);
  const [fuelType, setFuelType] = useState("Petrol");

  const result = useMemo(() => {
    const safeMileage = Math.max(mileage, 0.1);
    const totalDistance = distance * trips;
    const fuelNeeded = totalDistance / safeMileage;
    const totalCost = fuelNeeded * fuelPrice;

    return {
      totalDistance,
      fuelNeeded,
      totalCost,
      costPerKm: totalCost / Math.max(totalDistance, 1),
      dailyCost: totalCost / 30,
    };
  }, [distance, mileage, fuelPrice, trips]);

  const reset = () => {
    setDistance(250);
    setMileage(18);
    setFuelPrice(105);
    setTrips(1);
    setFuelType("Petrol");
  };

  const money = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <main className="min-h-screen overflow-hidden bg-[#07110e] text-white">
      <style>{`
        @keyframes roadMove {
          from { transform: translateX(0); }
          to { transform: translateX(-80px); }
        }
        @keyframes carDrive {
          0%,100% { transform: translateY(0) rotate(0); }
          50% { transform: translateY(-5px) rotate(.5deg); }
        }
        @keyframes wheelSpin {
          to { transform: rotate(360deg); }
        }
        @keyframes fuelPulse {
          0%,100% { opacity:.45; }
          50% { opacity:1; }
        }
        @keyframes gaugeGlow {
          0%,100% { filter:drop-shadow(0 0 4px #84cc16); }
          50% { filter:drop-shadow(0 0 15px #84cc16); }
        }
        @keyframes floatFuel {
          0%,100% { transform:translateY(0); }
          50% { transform:translateY(-9px); }
        }
        .road-lines { animation:roadMove 1.2s linear infinite; }
        .moving-car { animation:carDrive 1.1s ease-in-out infinite; }
        .wheel { transform-origin:center; animation:wheelSpin .7s linear infinite; }
        .fuel-glow { animation:fuelPulse 2s ease-in-out infinite; }
        .gauge-glow { animation:gaugeGlow 2.5s ease-in-out infinite; }
        .floating-fuel { animation:floatFuel 3s ease-in-out infinite; }
        .glass-panel {
          background:rgba(255,255,255,.035);
          border:1px solid rgba(255,255,255,.09);
          backdrop-filter:blur(18px);
        }
        input[type=range] { accent-color:#a3e635; }
        input[type=number] { color-scheme:dark; }
      `}</style>

      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">
        <Link
          to="/calculators/everyday-calculators"
          className="mb-8 inline-flex items-center gap-2 text-sm text-lime-300 transition hover:text-white"
        >
          <ArrowLeft size={17} /> Everyday calculators
        </Link>

        <section className="relative mb-8 overflow-hidden rounded-[30px] border border-lime-400/20 bg-gradient-to-br from-[#15291b] via-[#102019] to-[#07110e] p-6 md:p-10">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-lime-400/10 blur-[90px]" />
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-lime-300">
                <span className="h-2 w-2 rounded-full bg-lime-400 fuel-glow" />
                Live fuel estimator
              </div>
              <h1 className="max-w-xl text-4xl font-black tracking-tight md:text-6xl">
                Fuel Cost <span className="text-lime-400">Calculator</span>
              </h1>
              <p className="mt-5 max-w-lg leading-7 text-gray-400">
                Plan your journey smarter. Calculate fuel consumption, trip
                expenses and cost per kilometre with a live estimate.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <div className="rounded-xl border border-white/10 bg-black/20 px-4 py-3">
                  <Fuel className="mb-2 text-lime-400" size={20} />
                  <p className="text-xs text-gray-400">Fuel efficiency</p>
                  <p className="font-bold">{mileage} km/L</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/20 px-4 py-3">
                  <RouteIcon className="mb-2 text-lime-400" size={20} />
                  <p className="text-xs text-gray-400">Trip distance</p>
                  <p className="font-bold">{result.totalDistance} km</p>
                </div>
              </div>
            </div>

            <div className="relative min-h-[235px] overflow-hidden rounded-2xl border border-lime-400/15 bg-[#07120e]">
              <div className="absolute left-6 top-5 flex items-center gap-2 text-xs font-bold tracking-widest text-lime-300">
                <span className="h-2 w-2 rounded-full bg-lime-400 fuel-glow" />
                JOURNEY IN MOTION
              </div>
              <div className="floating-fuel absolute right-8 top-10 text-lime-300/40">
                <Fuel size={36} />
              </div>
              <div className="absolute bottom-[67px] left-0 right-0 h-[2px] bg-lime-400/20" />
              <div className="absolute bottom-[34px] left-0 right-0 h-[4px] overflow-hidden bg-white/10">
                <div className="road-lines flex h-full w-[200%] gap-12">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <span key={i} className="h-full w-10 shrink-0 bg-lime-300/60" />
                  ))}
                </div>
              </div>
              <div className="moving-car absolute bottom-[42px] left-[35%] z-10 text-lime-300">
                <svg width="130" height="72" viewBox="0 0 130 72" fill="none">
                  <path d="M17 43L24 25Q27 19 35 19H83Q90 19 96 27L108 43H117Q122 43 122 49V56H9V48Q9 43 17 43Z" fill="#84cc16"/>
                  <path d="M34 23H57V39H24L31 25Q32 23 34 23Z" fill="#17351c"/>
                  <path d="M63 23H82Q86 23 90 29L98 39H63V23Z" fill="#17351c"/>
                  <path d="M12 44H119" stroke="#d9f99d" strokeWidth="2"/>
                  <circle cx="34" cy="56" r="10" fill="#111827" stroke="#a3e635" strokeWidth="3"/>
                  <circle cx="34" cy="56" r="3" fill="#a3e635"/>
                  <circle cx="99" cy="56" r="10" fill="#111827" stroke="#a3e635" strokeWidth="3"/>
                  <circle cx="99" cy="56" r="3" fill="#a3e635"/>
                  <path d="M113 45H121" stroke="#fef08a" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="absolute bottom-3 left-5 text-[10px] font-bold tracking-[.3em] text-gray-500">
                RUPEEWISE ROAD SIMULATOR
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
          <section className="glass-panel rounded-3xl p-6 md:p-8">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.2em] text-lime-400">Trip configuration</p>
                <h2 className="mt-2 text-2xl font-bold">Your journey details</h2>
              </div>
              <button onClick={reset} className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs text-gray-300 transition hover:border-lime-400 hover:text-lime-300">
                <RotateCcw size={14} /> Reset
              </button>
            </div>

            <div className="mb-7">
              <label className="mb-3 block text-sm font-semibold text-gray-300">Fuel type</label>
              <div className="grid grid-cols-3 gap-2">
                {["Petrol", "Diesel", "CNG"].map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setFuelType(type);
                      setFuelPrice(type === "Petrol" ? 105 : type === "Diesel" ? 92 : 80);
                    }}
                    className={`rounded-xl border px-3 py-3 text-sm font-bold transition ${fuelType === type ? "border-lime-400 bg-lime-400/10 text-lime-300" : "border-white/10 text-gray-400 hover:border-white/30"}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-7">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-sm font-semibold text-gray-300">One-way distance</label>
                  <span className="rounded-lg bg-lime-400/10 px-3 py-1.5 font-bold text-lime-300">{distance} km</span>
                </div>
                <input className="w-full" type="range" min="1" max="2000" value={distance} onChange={(e) => setDistance(Number(e.target.value))} />
                <div className="mt-2 flex justify-between text-xs text-gray-500"><span>1 km</span><span>2,000 km</span></div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-sm font-semibold text-gray-300">Vehicle mileage</label>
                  <span className="rounded-lg bg-lime-400/10 px-3 py-1.5 font-bold text-lime-300">{mileage} km/L</span>
                </div>
                <input className="w-full" type="range" min="2" max="60" step=".5" value={mileage} onChange={(e) => setMileage(Number(e.target.value))} />
                <div className="mt-2 flex justify-between text-xs text-gray-500"><span>2 km/L</span><span>60 km/L</span></div>
              </div>

              <div>
                <div className="mb-3 flex items-center justify-between">
                  <label className="text-sm font-semibold text-gray-300">Fuel price per litre</label>
                  <span className="rounded-lg bg-lime-400/10 px-3 py-1.5 font-bold text-lime-300">â‚¹{fuelPrice}</span>
                </div>
                <input className="w-full" type="range" min="50" max="150" value={fuelPrice} onChange={(e) => setFuelPrice(Number(e.target.value))} />
                <div className="mt-2 flex justify-between text-xs text-gray-500"><span>â‚¹50</span><span>â‚¹150</span></div>
              </div>

              <div>
                <label className="mb-3 block text-sm font-semibold text-gray-300">Number of trips</label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setTrips(Math.max(1, trips - 1))} className="h-11 w-11 rounded-xl border border-white/10 text-xl hover:border-lime-400">âˆ’</button>
                  <div className="flex-1 rounded-xl border border-white/10 bg-black/20 py-2.5 text-center text-lg font-bold">{trips}</div>
                  <button onClick={() => setTrips(Math.min(100, trips + 1))} className="h-11 w-11 rounded-xl border border-white/10 text-xl hover:border-lime-400">+</button>
                </div>
                <p className="mt-2 text-xs text-gray-500">Number of times you travel this distance</p>
              </div>
            </div>
          </section>

          <section className="space-y-5">
            <div className="relative overflow-hidden rounded-3xl border border-lime-400/25 bg-gradient-to-br from-[#1b351e] to-[#0c1911] p-7">
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-lime-400/10 blur-3xl" />
              <div className="relative">
                <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-lime-300">
                  <IndianRupee size={18} /> ESTIMATED FUEL EXPENSE
                </div>
                <p className="text-5xl font-black tracking-tight md:text-6xl">{money(result.totalCost)}</p>
                <p className="mt-3 text-sm text-gray-400">Total estimated cost for {trips} trip{trips > 1 ? "s" : ""}</p>
                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <Fuel className="mb-2 text-lime-300" size={20} />
                    <p className="text-xs text-gray-400">Fuel required</p>
                    <p className="mt-1 text-xl font-bold">{result.fuelNeeded.toFixed(2)} L</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <RouteIcon className="mb-2 text-lime-300" size={20} />
                    <p className="text-xs text-gray-400">Total distance</p>
                    <p className="mt-1 text-xl font-bold">{result.totalDistance.toLocaleString("en-IN")} km</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <h3 className="mb-5 flex items-center gap-2 font-bold"><Gauge className="text-lime-400" size={19} /> Cost breakdown</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Cost per kilometre</span>
                  <span className="font-bold text-white">{money(result.costPerKm)}</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Fuel price / litre</span>
                  <span className="font-bold text-white">{money(fuelPrice)}</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Estimated monthly cost</span>
                  <span className="font-bold text-lime-300">{money(result.dailyCost * 30)}</span>
                </div>
                <div className="h-px bg-white/10" />
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Fuel category</span>
                  <span className="font-bold text-white">{fuelType}</span>
                </div>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6">
              <div className="mb-4 flex items-center gap-2 text-lime-300">
                <TrendingUp size={19} />
                <h3 className="font-bold text-white">Journey insights</h3>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-lime-400/10 p-2 text-lime-300"><Zap size={18} /></div>
                <div>
                  <p className="text-sm font-semibold">Your fuel efficiency</p>
                  <p className="mt-1 text-xs leading-5 text-gray-400">
                    Your vehicle uses approximately {(100 / mileage).toFixed(2)} litres per 100 km.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-3">
                <div className="rounded-xl bg-lime-400/10 p-2 text-lime-300"><Car size={18} /></div>
                <div>
                  <p className="text-sm font-semibold">Trip budget</p>
                  <p className="mt-1 text-xs leading-5 text-gray-400">
                    Keep around {money(result.totalCost * 1.1)} aside for a 10% fuel-cost buffer.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <p className="mt-8 text-center text-xs leading-6 text-gray-500">
          Estimates are based on the mileage and fuel price you enter. Actual fuel consumption and prices may vary depending on traffic, driving style and location.
        </p>
      </div>
    </main>
  );
}

