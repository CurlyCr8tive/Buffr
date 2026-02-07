import { useState } from "react";
import { Link } from "wouter";
import { Check, ChevronRight, Home } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";

export function HomeScreen() {
  const [activeCard, setActiveCard] = useState(0);

  const cards = [
    {
      label: "Safe-to-Spend:",
      amount: "$450",
      hasCheck: true,
    },
    {
      label: "Buffer Amount",
      amount: "$200",
      hasCheck: false,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-[390px] mx-auto pb-20">
      <header className="flex items-center justify-between px-6 pt-4 pb-2">
        <h1 className="text-2xl font-bold text-neutral-950" data-testid="text-app-title">
          Buffr
        </h1>
        <Link href="/profile">
          <button
            className="w-9 h-9 rounded-full bg-[#e9d4ff] flex items-center justify-center"
            data-testid="button-avatar"
          >
            <span className="text-sm font-semibold text-[#ac46ff]">A</span>
          </button>
        </Link>
      </header>

      <section className="px-6 pt-4">
        <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-3">
          {cards.map((card, index) => (
            <div
              key={index}
              className="min-w-[300px] snap-center rounded-2xl p-5 flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, #2d0a4e 0%, #5b1fa6 50%, #ac46ff 100%)",
              }}
              data-testid={`card-spend-${index}`}
              onClick={() => setActiveCard(index)}
            >
              <div className="flex items-center gap-2 mb-2">
                {card.hasCheck && (
                  <div className="w-6 h-6 rounded-full bg-[#22c55e] flex items-center justify-center">
                    <Check size={14} color="white" strokeWidth={3} />
                  </div>
                )}
                <span className="text-white/80 text-sm font-medium">{card.label}</span>
              </div>
              <p className="text-white text-4xl font-bold" data-testid={`text-amount-${index}`}>
                {card.amount}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-1.5 mt-1">
          {[0, 1, 2].map((dot) => (
            <div
              key={dot}
              className={`w-2 h-2 rounded-full ${
                dot === activeCard ? "bg-[#ac46ff]" : "bg-gray-300"
              }`}
              data-testid={`dot-indicator-${dot}`}
            />
          ))}
        </div>
      </section>

      <section className="px-6 pt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-neutral-950" data-testid="text-bill-radar">
            Bill Radar
          </h2>
          <Link href="/bills">
            <span
              className="text-sm font-medium text-[#ac46ff] flex items-center gap-1"
              data-testid="link-see-all"
            >
              See all <ChevronRight size={14} />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div
            className="rounded-2xl p-4"
            style={{ background: "linear-gradient(135deg, #2d0a4e 0%, #4a1a8a 100%)" }}
            data-testid="card-bill-rent"
          >
            <div className="w-10 h-10 rounded-xl bg-[#e9d4ff] flex items-center justify-center mb-3">
              <Home size={18} color="#ac46ff" />
            </div>
            <h3 className="text-white font-semibold text-base">Rent</h3>
            <p className="text-white/60 text-xs mt-0.5">3 days</p>
            <p className="text-white font-bold text-xl mt-2" data-testid="text-rent-amount">$1200</p>
          </div>

          <div
            className="rounded-2xl p-4"
            style={{ background: "linear-gradient(135deg, #2d0a4e 0%, #4a1a8a 100%)" }}
            data-testid="card-bill-netflix"
          >
            <div className="w-10 h-10 rounded-xl bg-[#fb2c36] flex items-center justify-center mb-3">
              <span className="text-white font-bold text-sm">N</span>
            </div>
            <h3 className="text-white font-semibold text-base">Netflix</h3>
            <p className="text-white/60 text-xs mt-0.5">12 days</p>
            <p className="text-white font-bold text-xl mt-2" data-testid="text-netflix-amount">$15.99</p>
          </div>
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
