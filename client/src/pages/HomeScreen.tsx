import { useState } from "react";
import { Link } from "wouter";
import { Check, ChevronRight, Home, Zap, CreditCard, Tv, DollarSign } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { useAppData } from "@/lib/AppDataContext";
import { formatDistanceToNowStrict } from "date-fns";

function getBillIcon(iconType?: string) {
  switch (iconType) {
    case 'home':
      return (
        <div className="w-12 h-12 rounded-2xl bg-[#e9d4ff] flex items-center justify-center">
          <Home size={22} color="#6B46C1" />
        </div>
      );
    case 'zap':
      return (
        <div className="w-12 h-12 rounded-2xl bg-[#e9d4ff] flex items-center justify-center">
          <Zap size={22} color="#6B46C1" />
        </div>
      );
    case 'credit-card':
      return (
        <div className="w-12 h-12 rounded-2xl bg-[#e9d4ff] flex items-center justify-center">
          <CreditCard size={22} color="#6B46C1" />
        </div>
      );
    case 'netflix':
      return (
        <div className="w-12 h-12 rounded-2xl bg-[#fb2c36] flex items-center justify-center">
          <span className="text-white font-bold text-xl">N</span>
        </div>
      );
    default:
      return (
        <div className="w-12 h-12 rounded-2xl bg-[#e9d4ff] flex items-center justify-center">
          <DollarSign size={22} color="#6B46C1" />
        </div>
      );
  }
}

export function HomeScreen() {
  const { safeToSpend, settings, upcomingBills, loading } = useAppData();
  const [activeCard, setActiveCard] = useState(0);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white max-w-[390px] mx-auto">
        <div className="animate-spin w-8 h-8 border-4 border-[#6B46C1] border-t-transparent rounded-full" />
      </div>
    );
  }

  const cards = [
    {
      label: "Safe-to-Spend:",
      amount: `$${Math.round(safeToSpend).toLocaleString()}`,
      hasCheck: safeToSpend > 0,
    },
    {
      label: "Buffer Amount",
      amount: `$${settings.bufferAmount}`,
      hasCheck: false,
    },
  ];

  const billRadarBills = upcomingBills.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen max-w-[390px] mx-auto pb-20"
      style={{ background: "linear-gradient(180deg, #667eea 0%, #764ba2 40%, #f5f5f5 70%)" }}
    >
      <header className="flex items-center justify-between px-6 pt-4 pb-2">
        <h1 className="text-2xl font-bold text-white" data-testid="text-app-title">
          Buffr
        </h1>
        <Link href="/profile">
          <button
            className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center"
            data-testid="button-avatar"
          >
            <span className="text-sm font-semibold text-white">A</span>
          </button>
        </Link>
      </header>

      <section className="px-6 pt-4">
        <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-3">
          {cards.map((card, index) => (
            <div
              key={index}
              className="min-w-[280px] snap-center rounded-2xl p-5 flex-shrink-0 bg-white/15 backdrop-blur-sm"
              data-testid={`card-spend-${index}`}
              onClick={() => setActiveCard(index)}
            >
              <div className="flex items-center gap-2 mb-2">
                {card.hasCheck && (
                  <div className="w-6 h-6 rounded-full bg-[#10B981] flex items-center justify-center">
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
          {[0, 1].map((dot) => (
            <div
              key={dot}
              className={`w-2 h-2 rounded-full ${
                dot === activeCard ? "bg-white" : "bg-white/40"
              }`}
              data-testid={`dot-indicator-${dot}`}
            />
          ))}
        </div>
      </section>

      <section className="px-6 pt-6 flex-1">
        <div className="bg-white rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-neutral-950" data-testid="text-bill-radar">
              Bill Radar
            </h2>
            <Link href="/bills">
              <span
                className="text-sm font-medium text-[#6B46C1] flex items-center gap-1"
                data-testid="link-see-all"
              >
                See all <ChevronRight size={14} />
              </span>
            </Link>
          </div>

          {billRadarBills.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-8" data-testid="text-no-bills">
              No upcoming bills. You're all set!
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {billRadarBills.map((bill) => {
                const dueDate = new Date(bill.dueDate);
                const distance = formatDistanceToNowStrict(dueDate, { addSuffix: false });
                return (
                  <div
                    key={bill.id}
                    className="rounded-2xl p-4"
                    style={{ background: "linear-gradient(135deg, #2d0a4e 0%, #4a1a8a 100%)" }}
                    data-testid={`card-bill-${bill.id}`}
                  >
                    {getBillIcon(bill.iconType)}
                    <h3 className="text-white font-semibold text-base mt-2">{bill.name}</h3>
                    <p className="text-white/60 text-xs mt-0.5">{distance}</p>
                    <p className="text-white font-bold text-xl mt-2" data-testid={`text-bill-amount-${bill.id}`}>
                      ${bill.amount.toLocaleString()}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
