import { useState } from "react";
import { Info, Landmark } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { BottomNav } from "@/components/BottomNav";

export function SettingsScreen() {
  const [bufferAmount, setBufferAmount] = useState([200]);
  const [gentleReminders, setGentleReminders] = useState(true);

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-[390px] mx-auto pb-20">
      <header className="px-6 pt-4 pb-4">
        <h1 className="text-2xl font-bold text-neutral-950" data-testid="text-settings-title">
          Settings & Buffer
        </h1>
      </header>

      <main className="flex-1 px-6 space-y-6">
        <section data-testid="section-buffer-amount">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-base font-semibold text-neutral-950">Buffer Amount</h3>
            <Info size={16} color="#99a1ae" />
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-3xl font-bold text-[#ac46ff]" data-testid="text-buffer-value">
              ${bufferAmount[0]}
            </span>
          </div>
          <Slider
            value={bufferAmount}
            onValueChange={setBufferAmount}
            max={500}
            min={0}
            step={10}
            className="[&>span:first-child>span]:bg-[#ac46ff] [&>span:last-child]:bg-[#ac46ff] [&>span:last-child]:border-[#ac46ff]"
            data-testid="slider-buffer"
          />
          <p className="text-sm text-gray-500 mt-2">
            Your safety net. Pretend it's not there.
          </p>
        </section>

        <section data-testid="section-reminders">
          <h3 className="text-base font-semibold text-neutral-950 mb-3">Reminder Intensity</h3>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-neutral-700">Gentle</span>
            <Switch
              checked={gentleReminders}
              onCheckedChange={setGentleReminders}
              className="data-[state=checked]:bg-[#ac46ff]"
              data-testid="switch-gentle"
            />
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Light nudges instead of aggressive alerts. We'll remind you gently so you stay on track without stress.
          </p>
        </section>

        <section data-testid="section-accounts">
          <h3 className="text-base font-semibold text-neutral-950 mb-3">Accounts & Income</h3>
          <div className="space-y-3">
            <div className="rounded-2xl border border-gray-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#e9d4ff] flex items-center justify-center">
                  <Landmark size={20} color="#ac46ff" />
                </div>
                <div>
                  <h4 className="font-medium text-neutral-950 text-sm">Primary Card Balance</h4>
                </div>
              </div>
              <span className="font-bold text-neutral-950 text-lg" data-testid="text-card-balance">
                $4,500
              </span>
            </div>

            <div className="rounded-2xl border border-gray-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#e9d4ff] flex items-center justify-center">
                  <Landmark size={20} color="#ac46ff" />
                </div>
                <div>
                  <h4 className="font-medium text-neutral-950 text-sm">Primary Account Balance</h4>
                </div>
              </div>
              <span className="font-bold text-neutral-950 text-lg" data-testid="text-account-balance">
                $1,200
              </span>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
