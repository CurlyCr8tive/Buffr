import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Star, Trophy, Flame, Shield, Rocket, Home, DollarSign, Zap, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BottomNav } from "@/components/BottomNav";
import { useAppData } from "@/lib/AppDataContext";

export function DailyTab() {
  const { safeToSpend, criticalBills, markBillPaid, settings, loading, doCheckIn } = useAppData();

  useEffect(() => {
    doCheckIn();
  }, [doCheckIn]);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const moods = [
    { id: "calm", label: "Calm", icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg> },
    { id: "overwhelmed", label: "Overwhelmed", icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="8" x2="16" y1="15" y2="15"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg> },
    { id: "impulsive", label: "Impulsive", icon: <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6B46C1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 13a4 4 0 0 0 8 0"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg> },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white max-w-[390px] mx-auto">
        <div className="animate-spin w-8 h-8 border-4 border-[#6B46C1] border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-[390px] mx-auto pb-20">
      <header className="px-6 pt-4 pb-2">
        <h1 className="text-2xl font-bold text-neutral-950" data-testid="text-daily-title">
          Buffr
        </h1>
        <div className="flex gap-6 mt-3">
          <button
            className="text-sm font-semibold text-[#6B46C1] border-b-2 border-[#6B46C1] pb-1"
            data-testid="tab-daily"
          >
            Daily
          </button>
          <Link href="/learn">
            <button
              className="text-sm font-medium text-gray-400 pb-1"
              data-testid="tab-learn"
            >
              Learn
            </button>
          </Link>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto px-6 space-y-6 pt-4">
        <div
          className="rounded-2xl p-5 shadow-md"
          style={{ background: "linear-gradient(135deg, #1a0533 0%, #2d0a4e 50%, #5b1fa6 100%)" }}
          data-testid="card-forecast"
        >
          <div className="flex items-center gap-2 mb-1">
            <Star size={18} color="#fbbf24" fill="#fbbf24" />
            <span className="text-white/70 text-sm">Today's Forecast</span>
          </div>
          <p className="text-white text-4xl font-bold mt-2" data-testid="text-safe-amount">
            ${Math.round(safeToSpend).toLocaleString()}
          </p>
          <p className="text-white/70 text-sm mt-1">Safe to spend right now</p>

          <div className="mt-4 bg-white/10 rounded-xl p-4">
            <p className="text-white/90 text-sm leading-relaxed">
              {safeToSpend > 0
                ? `Hey there! We've got $${Math.round(safeToSpend)} in the safe zone today. We're looking steady!`
                : "Heads up! You might dip below your buffer this month. Let's look at what's coming up."
              }
            </p>
          </div>
        </div>

        <div data-testid="section-mood">
          <h3 className="text-base font-semibold text-neutral-950 mb-3">
            How are you feeling about your money today?
          </h3>
          <div className="flex gap-3">
            {moods.map((mood) => (
              <button
                key={mood.id}
                onClick={() => setSelectedMood(selectedMood === mood.id ? null : mood.id)}
                className={`flex-1 flex flex-col items-center gap-2 py-3 rounded-xl border-2 transition-colors ${
                  selectedMood === mood.id
                    ? "border-[#6B46C1] bg-[#f3e8ff]"
                    : "border-gray-200 bg-white"
                }`}
                data-testid={`button-mood-${mood.id}`}
              >
                <span className="flex items-center justify-center">{mood.icon}</span>
                <span className="text-xs font-medium text-neutral-700">{mood.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div data-testid="section-critical-48">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-semibold text-neutral-950">Critical 48 Hours</h3>
            <span className="text-xs text-gray-500">Bills due soon</span>
          </div>

          {criticalBills.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 p-4 text-center shadow-md">
              <p className="text-sm text-gray-500">No bills due in the next 48 hours. Nice!</p>
            </div>
          ) : (
            criticalBills.map((bill) => (
              <div key={bill.id} className="rounded-2xl border border-gray-200 p-4 mb-3 shadow-md">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#e9d4ff] flex items-center justify-center">
                      <Home size={18} color="#6B46C1" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-950">{bill.name}</h4>
                      <p className="text-xs text-gray-500">Due in 1 day</p>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-neutral-950" data-testid={`text-critical-${bill.id}`}>
                    ${bill.amount.toLocaleString()}
                  </span>
                </div>
                <div className="flex gap-2">
                  <Button
                    className="flex-1 bg-[#10B981] hover:bg-[#0ea572] text-white rounded-xl"
                    onClick={() => markBillPaid(bill.id)}
                    data-testid={`button-mark-paid-${bill.id}`}
                  >
                    Mark as Paid
                  </Button>
                  <Button
                    className="flex-1 bg-[#6B46C1] hover:bg-[#5a3aad] text-white rounded-xl"
                    data-testid={`button-snooze-${bill.id}`}
                  >
                    Snooze
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        <div
          className="rounded-2xl p-5 shadow-md"
          style={{ background: "linear-gradient(135deg, #2d0a4e 0%, #5b1fa6 100%)" }}
          data-testid="section-victory-vault"
        >
          <div className="flex items-center gap-2 mb-4">
            <Trophy size={20} color="#fbbf24" />
            <h3 className="text-white font-semibold text-base">Victory Vault</h3>
          </div>

          <div className="space-y-4">
            <div className="bg-white/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-white font-medium text-sm">Late Fees Defeated</span>
                <div className="flex items-center gap-1">
                  <span className="text-white font-bold text-2xl">$35</span>
                  <DollarSign size={16} color="#fbbf24" />
                </div>
              </div>
              <p className="text-white/60 text-xs">Saved this month by staying on track!</p>
            </div>

            <div className="bg-white/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Flame size={16} color="#f97316" />
                  <span className="text-white font-medium text-sm">Check-in Streak</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-white font-bold text-2xl">{settings.checkInStreak} days</span>
                  <Flame size={16} color="#f97316" />
                </div>
              </div>
              <Progress value={Math.min(settings.checkInStreak * 14.3, 100)} className="h-2 bg-white/20 [&>div]:bg-[#6B46C1]" />
              <p className="text-white/60 text-xs mt-2">
                2 more days to unlock Shield Status! <Shield size={12} className="inline" color="#8b5cf6" />
              </p>
            </div>
          </div>
        </div>

        <div data-testid="section-observations">
          <div className="flex items-center gap-2 mb-3">
            <h3 className="text-base font-semibold text-neutral-950">Gentle Observations</h3>
            <Badge className="bg-[#f3e8ff] text-[#6B46C1] border-0 no-default-hover-elevate no-default-active-elevate text-xs">
              Just FYI
            </Badge>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl border border-gray-200 p-4">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="font-semibold text-neutral-950 text-sm">Spending Pattern Noticed</h4>
                  <p className="text-xs text-gray-500 mt-1">
                    You've spent more on dining out this month than usual. Just something to be aware of.
                  </p>
                  <button
                    className="text-xs font-medium text-[#6B46C1] mt-2"
                    data-testid="link-view-details"
                  >
                    View Details &rarr;
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 p-4">
              <div className="flex items-start gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-purple-400 mt-1.5 flex-shrink-0" />
                <div className="flex-1">
                  <h4 className="font-semibold text-neutral-950 text-sm">New Subscription Spotted</h4>
                  <p className="text-xs text-gray-500 mt-1">
                    Noticed a charge from Disney+. Does this look like a keeper?
                  </p>
                  <div className="flex gap-2 mt-3">
                    <Button
                      size="sm"
                      className="bg-[#10B981] hover:bg-[#0ea572] text-white rounded-lg text-xs"
                      data-testid="button-keep-subscription"
                    >
                      Yes, keep it
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="rounded-lg text-xs"
                      data-testid="button-review-later"
                    >
                      Review later
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="rounded-2xl p-5 shadow-md"
          style={{ background: "linear-gradient(135deg, #f3e8ff 0%, #e9d4ff 100%)" }}
          data-testid="section-quick-win"
        >
          <div className="flex items-center gap-2 mb-3">
            <Rocket size={20} color="#6B46C1" />
            <h3 className="font-semibold text-neutral-950 text-base">Today's Quick Win</h3>
          </div>
          <p className="text-sm text-neutral-700 leading-relaxed">
            Set aside just 2 minutes to review your upcoming bills. Small steps = big progress!
          </p>
          <Button
            className="w-full mt-4 rounded-xl text-white font-semibold"
            style={{ background: "linear-gradient(90deg, #6B46C1 0%, #7c3aed 100%)" }}
            data-testid="button-lets-do-this"
          >
            Let's Do This!
          </Button>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
