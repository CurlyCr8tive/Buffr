import { useState } from "react";
import { Link } from "wouter";
import { Check, ChevronRight, Home, Zap, CreditCard, DollarSign, Calendar, Pencil, Trash2 } from "lucide-react";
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
  const { safeToSpend, settings, upcomingBills, loading, updateBill, deleteBill, markBillPaid } = useAppData();
  const [activeCard, setActiveCard] = useState(0);
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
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
      className="flex flex-col min-h-screen max-w-[390px] mx-auto pb-20"
      style={{
        background: "linear-gradient(160deg, #ff6b6b 0%, #ffa500 15%, #ffd93d 28%, #6bcb77 42%, #4d96ff 58%, #6B46C1 72%, #9b59b6 85%, #f5f5f5 95%)",
      }}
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

      <BottomNav />
    </div>
  );
}
