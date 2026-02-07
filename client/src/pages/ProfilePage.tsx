import { Link } from "wouter";
import { ChevronLeft, Pencil, Flame, Check, Star, Zap, Lock, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { BottomNav } from "@/components/BottomNav";
import { useAppData } from "@/lib/AppDataContext";
import type { ThemeId } from "@/lib/db";

export function ProfilePage() {
  const { settings, updateSettings, setTheme } = useAppData();

  const themes: { id: ThemeId; label: string; color: string; preview: string }[] = [
    { id: "forest", label: "Forest", color: "bg-green-500", preview: "from-green-400 to-emerald-600" },
    { id: "sunset", label: "Sunset", color: "bg-orange-500", preview: "from-orange-400 to-red-500" },
    { id: "ocean", label: "Ocean", color: "bg-sky-500", preview: "from-sky-400 to-blue-600" },
  ];

  const avatarUnlocked = settings.avatarUnlocked;
  const fullEditUnlocked = settings.fullEditUnlocked;

  const streakProgress = Math.min((settings.checkInStreak / 3) * 100, 100);
  const paymentsProgress = Math.min((settings.onTimePayments / 5) * 100, 100);
  const bufferProgress = Math.min((settings.bufferAmount / 500) * 100, 100);

  const avatarProgressValue = Math.max(streakProgress, settings.primaryCardLinked ? 100 : 0);
  const fullEditProgressValue = Math.max(paymentsProgress, bufferProgress);

  const wins = [
    { label: "ADHD Tax Saved", sublabel: "This year", value: "$127", icon: <Zap size={20} color="#f59e0b" /> },
    { label: "Check-in Streak", sublabel: "Keep it up!", value: `${settings.checkInStreak} days`, icon: <Flame size={20} color="#f97316" /> },
    { label: "On-Time Payments", sublabel: "All time", value: String(settings.onTimePayments), icon: <Check size={20} color="#22c55e" /> },
    { label: "Bills Paid", sublabel: "Total", value: String(settings.totalBillsPaid), icon: <Star size={20} color="#6B46C1" /> },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-[390px] mx-auto pb-20">
      <header className="flex items-center gap-3 px-6 pt-4 pb-2">
        <Link href="/">
          <button data-testid="button-back">
            <ChevronLeft size={24} color="#1a1a1a" />
          </button>
        </Link>
        <h1 className="text-xl font-bold text-neutral-950" data-testid="text-profile-title">
          Your Space
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto px-6 space-y-6 pt-2">
        <section data-testid="section-dathy-den">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-neutral-950">The Dathy Den</h2>
            {avatarUnlocked && (
              <Button size="icon" variant="ghost" data-testid="button-edit-den">
                <Pencil size={18} color="#99a1ae" />
              </Button>
            )}
          </div>

          <div className="rounded-2xl bg-[#f3e8ff] p-6 flex flex-col items-center relative">
            {!avatarUnlocked && (
              <div className="absolute top-3 right-3">
                <div className="flex items-center gap-1 bg-gray-800/70 text-white text-[10px] font-medium px-2 py-1 rounded-full">
                  <Lock size={10} />
                  <span>Locked</span>
                </div>
              </div>
            )}
            <div className={`w-32 h-32 rounded-2xl flex items-center justify-center mb-3 relative ${
              avatarUnlocked ? 'bg-[#e9d4ff]' : 'bg-gray-200'
            }`}>
              <div className={`w-20 h-20 rounded-full flex items-center justify-center ${
                avatarUnlocked ? 'bg-[#6B46C1]/20' : 'bg-gray-300/50'
              }`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={avatarUnlocked ? "#22c55e" : "#9ca3af"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 1c1 2 2 4.5 2 8 0 5.5-4.78 11-10 11Z"/>
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
                </svg>
              </div>
            </div>
            <p className="font-semibold text-neutral-950 text-base">
              {avatarUnlocked ? "Dathy" : "Meet Dathy"}
            </p>
            {!avatarUnlocked && (
              <p className="text-xs text-gray-500 mt-1 text-center">
                {settings.checkInStreak < 3
                  ? `${3 - settings.checkInStreak} more daily check-ins to unlock customization!`
                  : "Link your primary card to unlock!"}
              </p>
            )}
          </div>

          {!avatarUnlocked && (
            <div className="mt-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-medium text-gray-600">Avatar Unlock Progress</span>
                <span className="text-xs text-gray-400">{Math.round(avatarProgressValue)}%</span>
              </div>
              <Progress value={avatarProgressValue} className="h-2 bg-gray-200 [&>div]:bg-[#7c3aed]" />
              <p className="text-[11px] text-gray-400 mt-1.5">
                Streak: {settings.checkInStreak}/3 days
              </p>
            </div>
          )}

          {avatarUnlocked && (
            <div className="mt-3">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-medium text-gray-600">
                  {fullEditUnlocked ? "Full Edit Mode Unlocked" : "Next: Full Edit Mode"}
                </span>
                {!fullEditUnlocked && (
                  <span className="text-xs text-gray-400">{Math.round(fullEditProgressValue)}%</span>
                )}
              </div>
              {!fullEditUnlocked && (
                <>
                  <Progress value={fullEditProgressValue} className="h-2 bg-gray-200 [&>div]:bg-[#f59e0b]" />
                  <p className="text-[11px] text-gray-400 mt-1.5">
                    Pay {Math.max(0, 5 - settings.onTimePayments)} more bills on time or reach $500 buffer
                  </p>
                </>
              )}
              {fullEditUnlocked && (
                <p className="text-[11px] text-green-600 mt-1">
                  All customization features are unlocked!
                </p>
              )}
            </div>
          )}
        </section>

        <section data-testid="section-style-lab">
          <div className="flex items-center gap-2 mb-3">
            <Palette size={18} color="var(--theme-primary)" />
            <h2 className="text-lg font-semibold text-neutral-950">Style Lab</h2>
          </div>

          <div>
            <p className="text-xs text-gray-500 mb-2">App Theme</p>
            <div className="flex gap-2 mb-4 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setTheme(theme.id)}
                  className={`shrink-0 py-2.5 px-4 rounded-xl text-sm font-medium text-white transition-all ${theme.color} ${
                    settings.theme === theme.id
                      ? "ring-2 ring-offset-2 ring-gray-400 shadow-md scale-[1.02]"
                      : "opacity-60"
                  }`}
                  data-testid={`button-theme-${theme.id}`}
                >
                  {theme.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Star size={16} color="#fbbf24" />
                <div>
                  <span className="text-sm font-medium text-neutral-700 block">Auto-Surprise Mode</span>
                  <span className="text-xs text-gray-400">Unlock new decorative elements automatically</span>
                </div>
              </div>
              <Switch
                checked={avatarUnlocked}
                disabled={!avatarUnlocked}
                className="data-[state=checked]:bg-[#6B46C1]"
                data-testid="switch-auto-surprise"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-medium text-neutral-700">Full Edit Mode</span>
                  {!fullEditUnlocked && <Lock size={12} color="#9ca3af" />}
                </div>
                <span className="text-xs text-gray-400">
                  {fullEditUnlocked
                    ? "Full customization unlocked! Rearrange your dashboard."
                    : `Pay ${Math.max(0, 5 - settings.onTimePayments)} more bills on time or reach $500 buffer to unlock`
                  }
                </span>
              </div>
              <Switch
                checked={fullEditUnlocked}
                disabled={!fullEditUnlocked}
                className="data-[state=checked]:bg-[#6B46C1]"
                data-testid="switch-full-edit"
              />
            </div>
          </div>
        </section>

        <section data-testid="section-safety-controls">
          <h2 className="text-lg font-semibold text-neutral-950 mb-3">Financial Safety Controls</h2>

          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-xl border border-gray-200 p-4">
              <span className="text-sm font-medium text-neutral-700">Buffer Amount</span>
              <span className="font-bold" style={{ color: 'var(--theme-primary)' }} data-testid="text-profile-buffer">
                ${settings.bufferAmount}
              </span>
            </div>
            <p className="text-xs text-[#10B981] -mt-2 px-1">
              {settings.bufferAmount >= 500
                ? "Amazing! You've hit the $500 buffer goal!"
                : `$${500 - settings.bufferAmount} more to reach your $500 buffer goal`}
            </p>

            <div className="rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-neutral-700">Bill Reminders</span>
                <span className="text-sm font-medium" style={{ color: 'var(--theme-primary)' }}>
                  {settings.reminderIntensity === 'gentle' ? 'Gentle' : 'Persistent'}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => updateSettings({ reminderIntensity: 'gentle' })}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                    settings.reminderIntensity === "gentle"
                      ? "bg-[#10B981] text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                  data-testid="button-gentle"
                >
                  Gentle
                </button>
                <button
                  onClick={() => updateSettings({ reminderIntensity: 'persistent' })}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                    settings.reminderIntensity === "persistent"
                      ? "text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                  style={settings.reminderIntensity === "persistent" ? { background: 'var(--theme-primary)' } : {}}
                  data-testid="button-persistent"
                >
                  Persistent
                </button>
              </div>
            </div>
          </div>
        </section>

        <section data-testid="section-your-wins">
          <h2 className="text-lg font-semibold text-neutral-950 mb-3">Your Wins</h2>
          <div className="grid grid-cols-2 gap-3">
            {wins.map((win, i) => (
              <div
                key={i}
                className="rounded-xl border border-gray-200 p-4"
                data-testid={`card-win-${i}`}
              >
                <div className="mb-2">{win.icon}</div>
                <p className="text-sm text-gray-500">{win.label}</p>
                <p className="text-xl font-bold text-neutral-950">{win.value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{win.sublabel}</p>
              </div>
            ))}
          </div>
        </section>

        <section data-testid="section-customization-roadmap">
          <h2 className="text-lg font-semibold text-neutral-950 mb-3">Customization Roadmap</h2>
          <div className="space-y-3">
            <div className="rounded-xl border border-green-200 bg-green-50 p-4">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                  <Check size={14} color="white" />
                </div>
                <span className="text-sm font-semibold text-green-800">Level 1 - Theme Selection</span>
              </div>
              <p className="text-xs text-green-600 ml-8">Choose your calming app theme</p>
            </div>

            <div className={`rounded-xl border p-4 ${
              avatarUnlocked ? 'border-green-200 bg-green-50' : 'border-purple-200 bg-purple-50'
            }`}>
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  avatarUnlocked ? 'bg-green-500' : 'bg-purple-400'
                }`}>
                  {avatarUnlocked ? <Check size={14} color="white" /> : <Lock size={12} color="white" />}
                </div>
                <span className={`text-sm font-semibold ${avatarUnlocked ? 'text-green-800' : 'text-purple-800'}`}>
                  Level 2 - Avatar Customization
                </span>
              </div>
              <p className={`text-xs ml-8 ${avatarUnlocked ? 'text-green-600' : 'text-purple-600'}`}>
                {avatarUnlocked ? "Unlocked! Style your Dathy companion" : "3-day check-in streak to unlock"}
              </p>
            </div>

            <div className={`rounded-xl border p-4 ${
              fullEditUnlocked ? 'border-green-200 bg-green-50' : 'border-amber-200 bg-amber-50'
            }`}>
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  fullEditUnlocked ? 'bg-green-500' : 'bg-amber-400'
                }`}>
                  {fullEditUnlocked ? <Check size={14} color="white" /> : <Lock size={12} color="white" />}
                </div>
                <span className={`text-sm font-semibold ${fullEditUnlocked ? 'text-green-800' : 'text-amber-800'}`}>
                  Level 3 - Full Dashboard Edit
                </span>
              </div>
              <p className={`text-xs ml-8 ${fullEditUnlocked ? 'text-green-600' : 'text-amber-600'}`}>
                {fullEditUnlocked ? "Unlocked! Design your command center" : "$500 buffer or 5 on-time payments"}
              </p>
            </div>
          </div>
        </section>

        <section data-testid="section-account">
          <h2 className="text-lg font-semibold text-neutral-950 mb-3">Account</h2>
          <div className="space-y-1">
            <div className="flex items-center gap-3 py-3 border-b border-gray-100">
              <div>
                <span className="text-xs text-gray-400 block">Email</span>
                <span className="text-sm text-neutral-700" data-testid="text-email">alex@example.com</span>
              </div>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <span className="text-xs text-gray-400 block">Subscription</span>
                <span className="text-sm font-medium text-neutral-950">Buffr Plus</span>
              </div>
              <Badge className="bg-[#10B981] text-white border-0 no-default-hover-elevate no-default-active-elevate text-xs">
                Active
              </Badge>
            </div>

            <button className="flex items-center gap-3 py-3 w-full border-b border-gray-100" data-testid="link-privacy">
              <span className="text-sm text-neutral-700">Privacy & Data</span>
            </button>

            <button className="flex items-center gap-3 py-3 w-full" data-testid="link-help">
              <span className="text-sm text-neutral-700">Help & Support</span>
            </button>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
