import { useState, useRef, useCallback, useEffect } from "react";
import { Link } from "wouter";
import { Check, ChevronRight, Home, Zap, CreditCard, DollarSign, Calendar, Pencil, Trash2, ShieldCheck, User } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { useAppData } from "@/lib/AppDataContext";
import { formatDistanceToNowStrict } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Bill } from "@/lib/db";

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

function getBillIconSmall(iconType?: string) {
  switch (iconType) {
    case 'home':
      return <Home size={18} color="#6B46C1" />;
    case 'zap':
      return <Zap size={18} color="#6B46C1" />;
    case 'credit-card':
      return <CreditCard size={18} color="#6B46C1" />;
    case 'netflix':
      return <span className="text-white font-bold text-sm">N</span>;
    default:
      return <DollarSign size={18} color="#6B46C1" />;
  }
}

export function HomeScreen() {
  const { safeToSpend, settings, bills, upcomingBills, loading, updateBill, deleteBill, markBillPaid, doCheckIn } = useAppData();

  useEffect(() => {
    doCheckIn();
  }, [doCheckIn]);
  const [activeCard, setActiveCard] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollLeft = el.scrollLeft;
    const cardWidth = el.firstElementChild?.clientWidth || 280;
    const gap = 12;
    const index = Math.round(scrollLeft / (cardWidth + gap));
    setActiveCard(Math.min(Math.max(index, 0), 1));
  }, []);
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [bufferInfoOpen, setBufferInfoOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formName, setFormName] = useState("");
  const [formAmount, setFormAmount] = useState("");
  const [formDate, setFormDate] = useState("");

  const openBillDetail = (bill: Bill) => {
    setSelectedBill(bill);
    setEditMode(false);
    setDetailOpen(true);
  };

  const startEdit = () => {
    if (!selectedBill) return;
    setFormName(selectedBill.name);
    setFormAmount(selectedBill.amount.toString());
    setFormDate(selectedBill.dueDate);
    setEditMode(true);
  };

  const handleSave = async () => {
    if (!selectedBill || !formName.trim() || !formAmount || !formDate) return;
    const amount = parseFloat(formAmount);
    if (isNaN(amount) || amount <= 0) return;

    await updateBill({
      ...selectedBill,
      name: formName.trim(),
      amount,
      dueDate: formDate,
    });
    setDetailOpen(false);
    setSelectedBill(null);
  };

  const handleDelete = async () => {
    if (!selectedBill) return;
    await deleteBill(selectedBill.id);
    setDetailOpen(false);
    setSelectedBill(null);
  };

  const handleMarkPaid = async () => {
    if (!selectedBill) return;
    await markBillPaid(selectedBill.id);
    setDetailOpen(false);
    setSelectedBill(null);
  };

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

  const formatDueLabel = (dateStr: string) => {
    const due = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);
    if (due < today) return "Overdue";
    return formatDistanceToNowStrict(due, { addSuffix: false });
  };

  return (
    <div
      className="flex flex-col min-h-screen pb-20"
      style={{
        background: "linear-gradient(135deg, var(--theme-bg-start) 0%, var(--theme-bg-mid) 50%, var(--theme-bg-end) 100%)",
      }}
    >
      <header className="flex items-center justify-between px-6 pt-4 pb-2">
        <h1 className="text-2xl font-bold text-neutral-800" data-testid="text-app-title">
          Buffr
        </h1>
        <Link href="/profile">
          <button
            className="w-10 h-10 rounded-full bg-[#6B46C1] flex items-center justify-center border-2 border-white/40 shadow-md"
            data-testid="button-avatar"
          >
            <User size={20} color="white" />
          </button>
        </Link>
      </header>

      <section className="px-6 pt-4">
        <div ref={scrollRef} onScroll={handleScroll} className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3 purple-scrollbar">
          {cards.map((card, index) => (
            <button
              key={index}
              className="min-w-[280px] snap-center rounded-2xl p-5 flex-shrink-0 bg-white text-left transition-transform active:scale-[0.98] shadow-md"
              data-testid={`card-spend-${index}`}
              onClick={() => {
                setActiveCard(index);
                if (index === 0) setBreakdownOpen(true);
                if (index === 1) setBufferInfoOpen(true);
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                {card.hasCheck && (
                  <div className="w-6 h-6 rounded-full bg-[#10B981] flex items-center justify-center">
                    <Check size={14} color="white" strokeWidth={3} />
                  </div>
                )}
                <span className="text-neutral-600 text-sm font-medium">{card.label}</span>
              </div>
              <p className="text-neutral-950 text-4xl font-bold" data-testid={`text-amount-${index}`}>
                {card.amount}
              </p>
              {index === 0 && (
                <p className="text-xs text-[#6B46C1] mt-2 font-medium">Tap to see breakdown</p>
              )}
              {index === 1 && (
                <p className="text-xs text-[#6B46C1] mt-2 font-medium">Tap to learn more</p>
              )}
            </button>
          ))}
        </div>

        <div className="flex justify-center gap-1.5 mt-1">
          {[0, 1].map((dot) => (
            <div
              key={dot}
              className={`w-2 h-2 rounded-full ${
                dot === activeCard ? "bg-[#6B46C1]" : "bg-white/50"
              }`}
              data-testid={`dot-indicator-${dot}`}
            />
          ))}
        </div>
      </section>

      <section className="px-6 pt-6 flex-1">
        <div className="bg-white rounded-3xl p-5 shadow-md">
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
                const dueLabel = formatDueLabel(bill.dueDate);
                const isOverdue = dueLabel === "Overdue";
                return (
                  <button
                    key={bill.id}
                    className="rounded-2xl p-4 text-left transition-transform active:scale-[0.97]"
                    style={{ background: "linear-gradient(135deg, #2d0a4e 0%, #4a1a8a 100%)" }}
                    data-testid={`card-bill-${bill.id}`}
                    onClick={() => openBillDetail(bill)}
                  >
                    {getBillIcon(bill.iconType)}
                    <h3 className="text-white font-semibold text-base mt-2">{bill.name}</h3>
                    <p className={`text-xs mt-0.5 ${isOverdue ? 'text-[#F59E0B]' : 'text-white/60'}`}>
                      {isOverdue ? "Overdue" : dueLabel}
                    </p>
                    <p className="text-white font-bold text-xl mt-2" data-testid={`text-bill-amount-${bill.id}`}>
                      ${bill.amount.toLocaleString()}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-w-[360px] rounded-2xl">
          {selectedBill && !editMode && (
            <>
              <DialogHeader>
                <DialogTitle data-testid="text-detail-title">Bill Details</DialogTitle>
              </DialogHeader>
              <div className="pt-2 space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selectedBill.iconType === 'netflix' ? 'bg-[#fb2c36]' : 'bg-[#e9d4ff]'}`}>
                    {getBillIconSmall(selectedBill.iconType)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-950 text-lg">{selectedBill.name}</h3>
                    <p className="text-sm text-[#6B7280]">
                      {selectedBill.isPaid ? "Paid" : `Due ${selectedBill.dueDate}`}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#f3e8ff] p-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#6B46C1]">Amount</span>
                  <span className="text-2xl font-bold text-[#6B46C1]">
                    ${selectedBill.amount.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                  <Calendar size={14} />
                  <span>Due: {new Date(selectedBill.dueDate).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                </div>

                {selectedBill.paymentMethod === 'credit-card' && (
                  <div className="flex items-center gap-2 text-sm text-[#6B46C1]">
                    <CreditCard size={14} />
                    <span>Paid via Credit Card</span>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  {!selectedBill.isPaid && (
                    <Button
                      className="flex-1 bg-[#10B981] text-white rounded-xl"
                      onClick={handleMarkPaid}
                      data-testid="button-detail-mark-paid"
                    >
                      <Check size={16} className="mr-1" /> Mark Paid
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    className="flex-1 rounded-xl"
                    onClick={startEdit}
                    data-testid="button-detail-edit"
                  >
                    <Pencil size={16} className="mr-1" /> Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-xl text-red-500 border-red-200"
                    onClick={handleDelete}
                    data-testid="button-detail-delete"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </>
          )}

          {selectedBill && editMode && (
            <>
              <DialogHeader>
                <DialogTitle data-testid="text-edit-title">Edit Bill</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-2">
                <div>
                  <label className="text-sm font-medium text-neutral-700 block mb-1">Bill Name</label>
                  <Input
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g., Rent, Netflix"
                    className="rounded-xl"
                    data-testid="input-edit-name"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-700 block mb-1">Amount</label>
                  <Input
                    type="number"
                    value={formAmount}
                    onChange={(e) => setFormAmount(e.target.value)}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    className="rounded-xl"
                    data-testid="input-edit-amount"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-neutral-700 block mb-1">Due Date</label>
                  <Input
                    type="date"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    className="rounded-xl"
                    data-testid="input-edit-date"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button
                    variant="outline"
                    className="flex-1 rounded-xl"
                    onClick={() => setEditMode(false)}
                    data-testid="button-edit-back"
                  >
                    Back
                  </Button>
                  <Button
                    className="flex-1 bg-[#6B46C1] text-white rounded-xl"
                    onClick={handleSave}
                    data-testid="button-edit-save"
                  >
                    Save Changes
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={breakdownOpen} onOpenChange={setBreakdownOpen}>
        <DialogContent className="max-w-[360px] rounded-2xl">
          <DialogHeader>
            <DialogTitle data-testid="text-breakdown-title">Safe-to-Spend Breakdown</DialogTitle>
          </DialogHeader>
          <div className="pt-2 space-y-4">
            <div className="rounded-xl bg-[#f3e8ff] p-4 text-center">
              <p className="text-sm text-[#6B46C1] font-medium mb-1">Safe-to-Spend</p>
              <p className="text-3xl font-bold text-[#6B46C1]" data-testid="text-breakdown-total">
                ${Math.round(safeToSpend).toLocaleString()}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-600">Account Balance</span>
                <span className="text-sm font-semibold text-neutral-950">
                  ${settings.accountBalance.toLocaleString()}
                </span>
              </div>

              {(() => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                const thirtyDays = new Date(today.getTime() + 30 * 86400000);
                const unpaidBills = bills.filter((b) => {
                  const due = new Date(b.dueDate);
                  return !b.isPaid && due <= thirtyDays;
                });
                const accountBills = unpaidBills.filter((b) => b.paymentMethod !== 'credit-card');
                const ccBills = unpaidBills.filter((b) => b.paymentMethod === 'credit-card');
                const totalBills = unpaidBills.reduce((s, b) => s + b.amount, 0);
                const accountTotal = accountBills.reduce((s, b) => s + b.amount, 0);
                const ccTotal = ccBills.reduce((s, b) => s + b.amount, 0);

                const renderBillRow = (bill: typeof unpaidBills[0]) => (
                  <div key={bill.id} className="flex items-center justify-between py-1">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-md flex items-center justify-center ${bill.iconType === 'netflix' ? 'bg-[#fb2c36]' : 'bg-[#e9d4ff]'}`}>
                        {getBillIconSmall(bill.iconType)}
                      </div>
                      <span className="text-sm text-neutral-700">{bill.name}</span>
                    </div>
                    <span className="text-sm font-medium text-red-500">
                      -${bill.amount.toLocaleString()}
                    </span>
                  </div>
                );

                return (
                  <>
                    {accountBills.length > 0 && (
                      <div className="border-t border-neutral-100 pt-3">
                        <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-2">From Account</p>
                        {accountBills.map(renderBillRow)}
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-xs text-neutral-400">Subtotal</span>
                          <span className="text-xs font-medium text-red-400">-${accountTotal.toLocaleString()}</span>
                        </div>
                      </div>
                    )}

                    {ccBills.length > 0 && (
                      <div className="border-t border-neutral-100 pt-3">
                        <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-2">Via Credit Card</p>
                        {ccBills.map(renderBillRow)}
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-xs text-neutral-400">Subtotal</span>
                          <span className="text-xs font-medium text-red-400">-${ccTotal.toLocaleString()}</span>
                        </div>
                      </div>
                    )}

                    {unpaidBills.length === 0 && (
                      <div className="border-t border-neutral-100 pt-3">
                        <p className="text-sm text-neutral-400 italic">No upcoming bills</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                      <span className="text-sm text-neutral-600 font-medium">Total Bills</span>
                      <span className="text-sm font-semibold text-red-500">
                        -${totalBills.toLocaleString()}
                      </span>
                    </div>
                  </>
                );
              })()}

              <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                <span className="text-sm text-neutral-600">Buffer Amount</span>
                <span className="text-sm font-semibold text-amber-600">
                  -${settings.bufferAmount.toLocaleString()}
                </span>
              </div>

              <div className="rounded-xl bg-neutral-50 p-3 mt-2">
                <p className="text-xs text-neutral-500 leading-relaxed">
                  Safe-to-Spend = Account Balance - Upcoming Bills - Buffer
                </p>
                <p className="text-xs text-neutral-500 mt-1 font-mono">
                  ${settings.accountBalance.toLocaleString()} - ${(() => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    const thirtyDays = new Date(today.getTime() + 30 * 86400000);
                    return bills.filter(b => !b.isPaid && new Date(b.dueDate) <= thirtyDays).reduce((s, b) => s + b.amount, 0).toLocaleString();
                  })()} - ${settings.bufferAmount} = ${Math.round(safeToSpend).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={bufferInfoOpen} onOpenChange={setBufferInfoOpen}>
        <DialogContent className="max-w-[350px] rounded-2xl p-0 border-0">
          <div className="p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#e9d4ff] flex items-center justify-center">
                <ShieldCheck size={22} color="#6B46C1" />
              </div>
              <DialogTitle className="text-lg font-bold text-neutral-900">
                What is a Buffer?
              </DialogTitle>
            </div>

            <p className="text-sm text-neutral-600 leading-relaxed">
              Your buffer is a safety cushion -- money you set aside so unexpected expenses don't throw off your budget.
            </p>

            <div className="rounded-xl bg-[#f3e8ff] p-4 flex flex-col gap-2">
              <p className="text-sm font-semibold text-[#6B46C1]">Your current buffer</p>
              <p className="text-2xl font-bold text-[#6B46C1]" data-testid="text-buffer-info-amount">
                ${settings.bufferAmount}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide">How it works</p>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#10B981] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">1</span>
                </div>
                <p className="text-sm text-neutral-600">
                  We subtract your buffer from your available balance when calculating Safe-to-Spend.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#10B981] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">2</span>
                </div>
                <p className="text-sm text-neutral-600">
                  This means you always have a little extra saved up, even if you spend your entire Safe-to-Spend amount.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#10B981] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">3</span>
                </div>
                <p className="text-sm text-neutral-600">
                  You can adjust your buffer anytime in Settings. A bigger buffer means more peace of mind.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-amber-50 p-3 border border-amber-100">
              <p className="text-xs text-amber-700 leading-relaxed">
                Tip: Start with a small buffer (like $50) and increase it over time as you get comfortable. There's no wrong amount!
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <BottomNav />
    </div>
  );
}
