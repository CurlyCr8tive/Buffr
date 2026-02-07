import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, Pencil, Flame, Check, Star, Mail, HelpCircle, Lock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { BottomNav } from "@/components/BottomNav";
import { useAppData } from "@/lib/AppDataContext";

export function ProfilePage() {
  const { settings, updateSettings } = useAppData();
  const [selectedTheme, setSelectedTheme] = useState("forest");
  const [autoSurprise, setAutoSurprise] = useState(false);
  const [fullEditMode, setFullEditMode] = useState(false);

  const themes = [
    { id: "forest", label: "Forest", color: "bg-green-500" },
    { id: "sunset", label: "Sunset", color: "bg-orange-500" },
  ];

  const wins = [
    { label: "ADHD Tax Saved", sublabel: "This year", value: "$127", icon: <Zap size={20} color="#f59e0b" /> },
    { label: "Check-in Streak", sublabel: "Keep it up!", value: "5 days", icon: <Flame size={20} color="#f97316" /> },
    { label: "On-Time Payments", sublabel: "This month", value: "12", icon: <Check size={20} color="#22c55e" /> },
    { label: "Current Level", sublabel: "Rising Star", value: "Level 2", icon: <Star size={20} color="#6B46C1" /> },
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
            <Button size="icon" variant="ghost" data-testid="button-edit-den">
              <Pencil size={18} color="#99a1ae" />
            </Button>
          </div>

          <div className="rounded-2xl bg-[#f3e8ff] p-6 flex flex-col items-center">
            <div className="w-32 h-32 rounded-2xl bg-[#e9d4ff] flex items-center justify-center mb-3 relative">
              <div className="w-20 h-20 rounded-full bg-[#6B46C1]/20 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 1c1 2 2 4.5 2 8 0 5.5-4.78 11-10 11Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
              </div>
            </div>
            <p className="font-semibold text-neutral-950 text-base">Meet Dathy</p>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-neutral-950">Level 2</span>
              <span className="text-xs text-gray-500">Next: "Midnight Neon" Theme</span>
            </div>
            <Progress value={60} className="h-2.5 bg-gray-200 [&>div]:bg-[#6B46C1]" />
            <p className="text-xs text-gray-500 mt-2">
              3 more on-time payments to unlock!
            </p>
          </div>
        </section>

        <section data-testid="section-style-lab">
          <h2 className="text-lg font-semibold text-neutral-950 mb-3">Style Lab</h2>

          <div className="flex gap-2 mb-4">
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setSelectedTheme(theme.id)}
                className={`flex-1 py-2 px-3 rounded-full text-sm font-medium text-white ${theme.color} ${
                  selectedTheme === theme.id ? "ring-2 ring-offset-2 ring-gray-400" : "opacity-70"
                }`}
                data-testid={`button-theme-${theme.id}`}
              >
                {theme.label}
              </button>
            ))}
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
                checked={autoSurprise}
                onCheckedChange={setAutoSurprise}
                className="data-[state=checked]:bg-[#6B46C1]"
                data-testid="switch-auto-surprise"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-neutral-700 block">Full Edit Mode</span>
                <span className="text-xs text-gray-400">
                  {fullEditMode
                    ? "Full customization unlocked!"
                    : "Keep going! You're only 2 days away from unlocking this!"
                  }
                </span>
              </div>
              <Switch
                checked={fullEditMode}
                onCheckedChange={setFullEditMode}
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
              <span className="font-bold text-[#6B46C1]" data-testid="text-profile-buffer">
                ${settings.bufferAmount}
              </span>
            </div>
            <p className="text-xs text-[#10B981] -mt-2 px-1">
              Your safety net for peace of mind.
            </p>

            <div className="rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-neutral-700">Bill Reminders</span>
                <span className="text-sm text-[#6B46C1] font-medium">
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
                      ? "bg-[#6B46C1] text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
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
