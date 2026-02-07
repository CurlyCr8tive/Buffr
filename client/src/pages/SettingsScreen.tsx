import { useState } from "react";
import { Info, Landmark, CreditCard, DollarSign, Bell, Calendar, ChevronRight, ShieldCheck, Wallet, Clock, Trash2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BottomNav } from "@/components/BottomNav";
import { useAppData } from "@/lib/AppDataContext";
import type { PayFrequency } from "@/lib/db";
import settingsIllustration from "@assets/settings-illustration.png";

export function SettingsScreen() {
  const { settings, updateSettings, safeToSpend } = useAppData();
  const [editingBalance, setEditingBalance] = useState(false);
  const [editingCard, setEditingCard] = useState(false);
  const [editingIncome, setEditingIncome] = useState(false);
  const [balanceInput, setBalanceInput] = useState("");
  const [cardInput, setCardInput] = useState("");
  const [incomeInput, setIncomeInput] = useState("");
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

  const saveIncome = () => {
    const val = parseFloat(incomeInput);
    if (!isNaN(val) && val >= 0) {
      updateSettings({ monthlyIncome: val });
    }
    setEditingIncome(false);
  };

  const payFrequencyLabels: Record<PayFrequency, string> = {
    weekly: 'Weekly',
    biweekly: 'Every 2 Weeks',
    monthly: 'Monthly',
  };

  const cyclePayFrequency = () => {
    const order: PayFrequency[] = ['weekly', 'biweekly', 'monthly'];
    const idx = order.indexOf(settings.payFrequency);
    const next = order[(idx + 1) % order.length];
    updateSettings({ payFrequency: next });
  };

  const notifyOptions = [1, 2, 3, 5, 7];
  const cycleNotifyBefore = () => {
    const idx = notifyOptions.indexOf(settings.notifyBefore);
    const next = notifyOptions[(idx + 1) % notifyOptions.length];
    updateSettings({ notifyBefore: next });
  };

  const daysUntilPay = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const pay = new Date(settings.nextPayDate);
    pay.setHours(0, 0, 0, 0);
    const diff = Math.ceil((pay.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(0, diff);
  };

  return (
    <div
      className="flex flex-col min-h-screen pb-20"
      style={{
        background: "linear-gradient(135deg, var(--theme-bg-start) 0%, var(--theme-bg-mid) 50%, var(--theme-bg-end) 100%)",
      }}
    >
      <header className="flex items-center justify-between px-6 pt-4 pb-2">
        <h1 className="text-2xl font-bold text-neutral-800" data-testid="text-settings-title">
          Settings
        </h1>
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-full bg-white/60 backdrop-blur-sm">
            <span className="text-xs font-medium text-neutral-600">Safe-to-Spend: </span>
            <span className="text-sm font-bold" style={{ color: 'var(--theme-primary)' }}>
              ${Math.round(safeToSpend).toLocaleString()}
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 space-y-3 pt-2">
        <section className="bg-white rounded-2xl shadow-md overflow-hidden" data-testid="section-settings-hero">
          <div className="flex items-center gap-4 p-4">
            <img
              src={settingsIllustration}
              alt="Settings illustration"
              className="w-24 h-24 object-cover rounded-xl"
              data-testid="img-settings-illustration"
            />
            <div className="flex-1">
              <h2 className="text-lg font-bold text-neutral-950">Your Money, Your Rules</h2>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                Customize how Buffr works for you. Adjust your safety net, track your income, and set reminders that feel right.
              </p>
            </div>
          </div>
        </section>

        <section
          className="rounded-2xl p-5 shadow-md text-white"
          style={{ background: "linear-gradient(135deg, #2d0a4e 0%, #4a1a8a 100%)" }}
          data-testid="section-buffer-amount"
        >
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} color="#a78bfa" />
              <h3 className="text-base font-semibold">Buffer Amount</h3>
            </div>
            <div className="flex items-center gap-1 relative">
              <button
                onClick={() => setBufferTipOpen(!bufferTipOpen)}
                className="p-1 rounded-full transition-colors"
                data-testid="button-buffer-info"
                aria-label="What is a buffer?"
              >
                <Info size={14} color="#a78bfa" />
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
              <span className="text-3xl font-bold" data-testid="text-buffer-value">
                ${settings.bufferAmount}
              </span>
            </div>
          </div>
          <p className="text-sm text-white/60 mb-4">
            Your safety net. Pretend it's not there.
          </p>
          <Slider
            value={[settings.bufferAmount]}
            onValueChange={handleBufferChange}
            max={1000}
            min={0}
            step={50}
            className="[&>span:first-child]:bg-white/20 [&>span:first-child>span]:bg-white [&>span:last-child]:bg-white [&>span:last-child]:border-white"
            data-testid="slider-buffer"
          />
          <div className="flex justify-between mt-2">
            <span className="text-xs text-white/40">$0</span>
            <span className="text-xs text-white/40">$1,000</span>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-5 shadow-md" data-testid="section-income">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--theme-primary)', opacity: 0.15 }}>
              <DollarSign size={16} style={{ color: 'var(--theme-primary)' }} />
            </div>
            <h3 className="text-base font-semibold text-neutral-950">Income & Pay Schedule</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-xl bg-neutral-50 p-3">
              <div>
                <span className="text-xs text-neutral-500 block">Monthly Income</span>
                <span className="text-sm font-medium text-neutral-700">Take-home pay</span>
              </div>
              {editingIncome ? (
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={incomeInput}
                    onChange={(e) => setIncomeInput(e.target.value)}
                    className="w-24 h-8 text-right rounded-lg text-sm"
                    data-testid="input-income"
                  />
                  <Button size="sm" onClick={saveIncome} style={{ background: 'var(--theme-primary)' }} className="text-white rounded-lg" data-testid="button-save-income">
                    Save
                  </Button>
                </div>
              ) : (
                <button
                  onClick={() => { setIncomeInput(settings.monthlyIncome.toString()); setEditingIncome(true); }}
                  className="text-right"
                  data-testid="button-edit-income"
                >
                  <span className="text-xl font-bold text-neutral-950">
                    ${settings.monthlyIncome.toLocaleString()}
                  </span>
                  <span className="text-xs text-neutral-400 block">/month</span>
                </button>
              )}
            </div>

            <div className="flex items-center justify-between rounded-xl bg-neutral-50 p-3">
              <div>
                <span className="text-xs text-neutral-500 block">Pay Frequency</span>
                <span className="text-sm font-medium text-neutral-700">How often you get paid</span>
              </div>
              <button
                onClick={cyclePayFrequency}
                className="px-3 py-1.5 rounded-lg text-sm font-semibold text-white"
                style={{ background: 'var(--theme-primary)' }}
                data-testid="button-pay-frequency"
              >
                {payFrequencyLabels[settings.payFrequency]}
              </button>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-neutral-50 p-3">
              <div>
                <span className="text-xs text-neutral-500 block">Next Payday</span>
                <span className="text-sm font-medium text-neutral-700">
                  {new Date(settings.nextPayDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={14} className="text-neutral-400" />
                <span className="text-sm font-bold" style={{ color: 'var(--theme-primary)' }}>
                  {daysUntilPay()} days
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-5 shadow-md" data-testid="section-accounts">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-[#e9d4ff] flex items-center justify-center">
              <Wallet size={16} color="#6B46C1" />
            </div>
            <h3 className="text-base font-semibold text-neutral-950">Accounts & Balances</h3>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl bg-neutral-50 p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#e9d4ff] flex items-center justify-center">
                    <CreditCard size={18} color="#6B46C1" />
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-950 text-sm">Primary Card</h4>
                    <span className="text-xs text-neutral-400">Credit Card</span>
                  </div>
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
                    <span className="font-bold text-neutral-950 text-xl">
                      ${settings.cardBalance.toLocaleString()}
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-xl bg-neutral-50 p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#d1fae5] flex items-center justify-center">
                    <Landmark size={18} color="#10B981" />
                  </div>
                  <div>
                    <h4 className="font-medium text-neutral-950 text-sm">Checking Account</h4>
                    <span className="text-xs text-neutral-400">Primary Account</span>
                  </div>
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
                    <Button size="sm" onClick={saveBalance} className="bg-[#10B981] text-white rounded-lg" data-testid="button-save-balance">
                      Save
                    </Button>
                  </div>
                ) : (
                  <button
                    onClick={() => { setBalanceInput(settings.accountBalance.toString()); setEditingBalance(true); }}
                    data-testid="button-edit-account-balance"
                  >
                    <span className="font-bold text-neutral-950 text-xl">
                      ${settings.accountBalance.toLocaleString()}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        <section
          className="rounded-2xl p-5 shadow-md text-white"
          style={{ background: "linear-gradient(135deg, #2d0a4e 0%, #4a1a8a 100%)" }}
          data-testid="section-reminders"
        >
          <div className="flex items-center gap-2 mb-3">
            <Bell size={18} color="#a78bfa" />
            <h3 className="text-base font-semibold">Notifications & Reminders</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-xl bg-white/10 p-3">
              <div>
                <span className="text-sm font-medium">Reminder Style</span>
                <span className="text-xs text-white/60 block">
                  {settings.reminderIntensity === 'gentle'
                    ? 'Gentle nudges, no pressure'
                    : 'Frequent reminders to stay on track'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-[#a78bfa]">
                  {settings.reminderIntensity === 'gentle' ? 'Gentle' : 'Persistent'}
                </span>
                <Switch
                  checked={settings.reminderIntensity === 'gentle'}
                  onCheckedChange={handleReminderChange}
                  className="data-[state=checked]:bg-[#a78bfa]"
                  data-testid="switch-gentle"
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-white/10 p-3">
              <div>
                <span className="text-sm font-medium">Bill Due Alerts</span>
                <span className="text-xs text-white/60 block">Remind me before a bill is due</span>
              </div>
              <button
                onClick={cycleNotifyBefore}
                className="px-3 py-1.5 rounded-lg text-sm font-semibold bg-white/20"
                data-testid="button-notify-before"
              >
                {settings.notifyBefore} day{settings.notifyBefore > 1 ? 's' : ''} before
              </button>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-5 shadow-md" data-testid="section-stats">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-[#fef3c7] flex items-center justify-center">
              <Calendar size={16} color="#f59e0b" />
            </div>
            <h3 className="text-base font-semibold text-neutral-950">Your Progress</h3>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-neutral-50 p-3 text-center">
              <span className="text-2xl font-bold" style={{ color: 'var(--theme-primary)' }} data-testid="text-streak-stat">
                {settings.checkInStreak}
              </span>
              <span className="text-xs text-neutral-500 block mt-0.5">Day Streak</span>
            </div>
            <div className="rounded-xl bg-neutral-50 p-3 text-center">
              <span className="text-2xl font-bold text-[#10B981]" data-testid="text-on-time-stat">
                {settings.onTimePayments}
              </span>
              <span className="text-xs text-neutral-500 block mt-0.5">On-Time</span>
            </div>
            <div className="rounded-xl bg-neutral-50 p-3 text-center">
              <span className="text-2xl font-bold text-[#f59e0b]" data-testid="text-total-paid-stat">
                {settings.totalBillsPaid}
              </span>
              <span className="text-xs text-neutral-500 block mt-0.5">Bills Paid</span>
            </div>
          </div>
        </section>

        <section className="rounded-2xl bg-white/60 backdrop-blur-sm p-4 shadow-sm" data-testid="section-data">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trash2 size={16} className="text-neutral-400" />
              <div>
                <span className="text-sm font-medium text-neutral-700">Reset App Data</span>
                <span className="text-xs text-neutral-400 block">Clear all bills and start fresh</span>
              </div>
            </div>
            <ChevronRight size={16} className="text-neutral-400" />
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
