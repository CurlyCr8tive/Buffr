import { useState } from "react";
import { Info, Landmark, CreditCard } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BottomNav } from "@/components/BottomNav";
import { useAppData } from "@/lib/AppDataContext";

export function SettingsScreen() {
  const { settings, updateSettings } = useAppData();
  const [editingBalance, setEditingBalance] = useState(false);
  const [editingCard, setEditingCard] = useState(false);
  const [balanceInput, setBalanceInput] = useState("");
  const [cardInput, setCardInput] = useState("");
  const [bufferTipOpen, setBufferTipOpen] = useState(false);

  const handleBufferChange = (value: number[]) => {
    updateSettings({ bufferAmount: value[0] });
  };

  const handleReminderChange = (checked: boolean) => {
    updateSettings({ reminderIntensity: checked ? 'gentle' : 'persistent' });
  };

  const saveBalance = () => {
    const val = parseFloat(balanceInput);
    if (!isNaN(val) && val >= 0) {
      updateSettings({ accountBalance: val });
    }
    setEditingBalance(false);
  };

  const saveCard = () => {
    const val = parseFloat(cardInput);
    if (!isNaN(val) && val >= 0) {
      updateSettings({ cardBalance: val });
    }
    setEditingCard(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white max-w-[390px] mx-auto pb-20">
      <header className="px-6 pt-4 pb-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-neutral-950" data-testid="text-settings-title">
            Settings & Buffer
          </h1>
        </div>
      </header>

      <main className="flex-1 px-6 space-y-6">
        <section data-testid="section-buffer-amount">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-base font-semibold text-neutral-950">Buffer Amount</h3>
            <div className="flex items-center gap-1 relative">
              <button
                onClick={() => setBufferTipOpen(!bufferTipOpen)}
                onMouseEnter={() => setBufferTipOpen(true)}
                onMouseLeave={() => setBufferTipOpen(false)}
                className="p-1 rounded-full transition-colors"
                data-testid="button-buffer-info"
                aria-label="What is a buffer?"
              >
                <Info size={14} color="#99a1ae" />
              </button>
              {bufferTipOpen && (
                <div className="absolute right-0 top-8 z-50 w-64 rounded-xl bg-white shadow-lg border border-neutral-100 p-4">
                  <div className="absolute -top-2 right-4 w-4 h-4 bg-white border-l border-t border-neutral-100 rotate-45" />
                  <p className="text-sm font-semibold text-neutral-900 mb-1">What is a Buffer?</p>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-2">
                    Your buffer is a safety cushion -- money you set aside so unexpected expenses don't throw off your budget.
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-2">
                    We subtract it from your balance when calculating Safe-to-Spend, so you always have a little extra saved up.
                  </p>
                  <p className="text-xs text-amber-600 leading-relaxed">
                    Tip: Start small (like $50) and increase over time. There's no wrong amount!
                  </p>
                </div>
              )}
              <span className="text-2xl font-bold text-[#6B46C1]" data-testid="text-buffer-value">
                ${settings.bufferAmount}
              </span>
            </div>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Your safety net. Pretend it's not there.
          </p>
          <Slider
            value={[settings.bufferAmount]}
            onValueChange={handleBufferChange}
            max={1000}
            min={0}
            step={50}
            className="[&>span:first-child>span]:bg-[#6B46C1] [&>span:last-child]:bg-[#6B46C1] [&>span:last-child]:border-[#6B46C1]"
            data-testid="slider-buffer"
          />
          <div className="flex justify-between mt-1">
            <span className="text-xs text-gray-400">$0</span>
            <span className="text-xs text-gray-400">$1,000</span>
          </div>
        </section>

        <section data-testid="section-reminders">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-base font-semibold text-neutral-950">Reminder Intensity</h3>
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#6B46C1] font-medium">
                {settings.reminderIntensity === 'gentle' ? 'Gentle' : 'Persistent'}
              </span>
              <Switch
                checked={settings.reminderIntensity === 'gentle'}
                onCheckedChange={handleReminderChange}
                className="data-[state=checked]:bg-[#6B46C1]"
                data-testid="switch-gentle"
              />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Reminder intensity settings your account reminders. Buffer amount get gentle for your months, twice a week, once a day, once a month.
          </p>
        </section>

        <section data-testid="section-accounts">
          <h3 className="text-base font-semibold text-neutral-950 mb-3">Accounts & Income</h3>
          <div className="space-y-3">
            <div className="rounded-2xl border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#e9d4ff] flex items-center justify-center">
                    <CreditCard size={20} color="#6B46C1" />
                  </div>
                  <h4 className="font-medium text-neutral-950 text-sm">Primary Card Balance</h4>
                </div>
                {editingCard ? (
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={cardInput}
                      onChange={(e) => setCardInput(e.target.value)}
                      className="w-24 h-8 text-right rounded-lg text-sm"
                      data-testid="input-card-balance"
                    />
                    <Button size="sm" onClick={saveCard} className="bg-[#6B46C1] text-white rounded-lg" data-testid="button-save-card">
                      Save
                    </Button>
                  </div>
                ) : (
                  <button
                    onClick={() => { setCardInput(settings.cardBalance.toString()); setEditingCard(true); }}
                    data-testid="button-edit-card-balance"
                  >
                    <span className="font-bold text-neutral-950 text-2xl">
                      ${settings.cardBalance.toLocaleString()}
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#e9d4ff] flex items-center justify-center">
                    <Landmark size={20} color="#6B46C1" />
                  </div>
                  <h4 className="font-medium text-neutral-950 text-sm">Primary Account Balance</h4>
                </div>
                {editingBalance ? (
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      value={balanceInput}
                      onChange={(e) => setBalanceInput(e.target.value)}
                      className="w-24 h-8 text-right rounded-lg text-sm"
                      data-testid="input-account-balance"
                    />
                    <Button size="sm" onClick={saveBalance} className="bg-[#6B46C1] text-white rounded-lg" data-testid="button-save-balance">
                      Save
                    </Button>
                  </div>
                ) : (
                  <button
                    onClick={() => { setBalanceInput(settings.accountBalance.toString()); setEditingBalance(true); }}
                    data-testid="button-edit-account-balance"
                  >
                    <span className="font-bold text-neutral-950 text-2xl">
                      ${settings.accountBalance.toLocaleString()}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
