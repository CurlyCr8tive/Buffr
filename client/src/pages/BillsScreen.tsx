import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BottomNav } from "@/components/BottomNav";
import { useAppData } from "@/lib/AppDataContext";
import { Home, Zap, CreditCard, DollarSign, Plus, ChevronRight, Check, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Bill } from "@/lib/db";

function getBillIcon(iconType?: string, size: number = 22) {
  switch (iconType) {
    case 'home':
      return <Home size={size} color="#6B46C1" />;
    case 'zap':
      return <Zap size={size} color="#6B46C1" />;
    case 'credit-card':
      return <CreditCard size={size} color="#6B46C1" />;
    case 'netflix':
      return <span className="text-white font-bold text-xl">N</span>;
    default:
      return <DollarSign size={size} color="#6B46C1" />;
  }
}

function deriveIconType(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('rent') || lower.includes('mortgage') || lower.includes('housing')) return 'home';
  if (lower.includes('electric') || lower.includes('utilit') || lower.includes('water') || lower.includes('gas')) return 'zap';
  if (lower.includes('credit') || lower.includes('card') || lower.includes('loan')) return 'credit-card';
  if (lower.includes('netflix') || lower.includes('hulu') || lower.includes('disney') || lower.includes('streaming')) return 'netflix';
  return 'dollar';
}

const SWIPE_THRESHOLD = 60;
const REVEAL_WIDTH = 100;

function SwipeableBillCard({
  bill,
  overdue,
  onMarkPaid,
  onEdit,
}: {
  bill: Bill;
  overdue: boolean;
  onMarkPaid: () => void;
  onEdit: () => void;
}) {
  const [offsetX, setOffsetX] = useState(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const startX = useRef(0);
  const startY = useRef(0);
  const currentX = useRef(0);
  const isDragging = useRef(false);
  const isHorizontalSwipe = useRef<boolean | null>(null);
  const didSwipe = useRef(false);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    startY.current = e.touches[0].clientY;
    currentX.current = isRevealed ? -REVEAL_WIDTH : 0;
    isDragging.current = true;
    isHorizontalSwipe.current = null;
    didSwipe.current = false;
  }, [isRevealed]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging.current) return;

    const deltaX = e.touches[0].clientX - startX.current;
    const deltaY = e.touches[0].clientY - startY.current;

    if (isHorizontalSwipe.current === null) {
      if (Math.abs(deltaX) > 8 || Math.abs(deltaY) > 8) {
        isHorizontalSwipe.current = Math.abs(deltaX) > Math.abs(deltaY);
      }
      return;
    }

    if (!isHorizontalSwipe.current) return;

    e.preventDefault();
    didSwipe.current = true;

    const newOffset = currentX.current + deltaX;
    const clamped = Math.max(-REVEAL_WIDTH, Math.min(0, newOffset));
    setOffsetX(clamped);
  }, []);

  const handleTouchEnd = useCallback(() => {
    isDragging.current = false;
    isHorizontalSwipe.current = null;

    if (offsetX < -SWIPE_THRESHOLD) {
      setOffsetX(-REVEAL_WIDTH);
      setIsRevealed(true);
    } else {
      setOffsetX(0);
      setIsRevealed(false);
    }
  }, [offsetX]);

  const handleMarkPaid = useCallback(() => {
    setOffsetX(0);
    setIsRevealed(false);
    onMarkPaid();
  }, [onMarkPaid]);

  const resetSwipe = useCallback(() => {
    setOffsetX(0);
    setIsRevealed(false);
  }, []);

  const bgColor = bill.isPaid
    ? 'bg-gray-100'
    : overdue
      ? 'bg-gradient-to-r from-pink-100 to-orange-100'
      : 'bg-[#e9d4ff]';

  const iconBg = bill.iconType === 'netflix'
    ? 'bg-[#fb2c36]'
    : bill.iconType === 'credit-card' && overdue
      ? 'bg-gradient-to-r from-pink-300 to-orange-300'
      : 'bg-[#e9d4ff]';

  if (bill.isPaid) {
    return (
      <div
        className={`w-full ${bgColor} rounded-2xl p-4 flex items-center justify-between gap-3 shadow-md`}
        data-testid={`card-bill-${bill.id}`}
        onClick={onEdit}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className={`w-12 h-12 rounded-2xl ${iconBg} flex items-center justify-center flex-shrink-0 opacity-50`}>
            {getBillIcon(bill.iconType)}
          </div>
          <div className="flex flex-col min-w-0">
            <h3 className="font-medium text-neutral-950 text-base truncate line-through opacity-50">
              {bill.name}
            </h3>
            <p className="text-sm text-[#354152] opacity-50">Paid</p>
          </div>
        </div>
        <Badge className="bg-[#10B981] text-white border-0 no-default-hover-elevate no-default-active-elevate text-xs">
          Paid
        </Badge>
      </div>
    );
  }

  return (
    <div
      className="w-full relative rounded-2xl overflow-hidden shadow-md"
      data-testid={`card-bill-${bill.id}`}
    >
      <div
        className="absolute right-0 top-0 bottom-0 flex items-center justify-center rounded-r-2xl"
        style={{ width: `${REVEAL_WIDTH}px` }}
      >
        <button
          onClick={handleMarkPaid}
          className="w-full h-full bg-[#10B981] flex flex-col items-center justify-center gap-1 rounded-r-2xl transition-colors active:bg-[#059669]"
          data-testid={`button-mark-paid-${bill.id}`}
        >
          <Check size={22} color="white" strokeWidth={3} />
          <span className="text-white text-xs font-semibold">Paid</span>
        </button>
      </div>

      <div
        className={`${bgColor} rounded-2xl p-4 flex items-center justify-between gap-3 relative z-10 transition-transform`}
        style={{
          transform: `translateX(${offsetX}px)`,
          transitionDuration: isDragging.current ? '0ms' : '250ms',
          transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={() => {
          if (isRevealed) {
            resetSwipe();
          } else if (!didSwipe.current) {
            onEdit();
          }
        }}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className={`w-12 h-12 rounded-2xl ${iconBg} flex items-center justify-center flex-shrink-0`}>
            {getBillIcon(bill.iconType)}
          </div>
          <div className="flex flex-col min-w-0">
            <h3 className="font-medium text-neutral-950 text-base truncate">
              {bill.name}
            </h3>
            <p className="text-sm text-[#354152]">
              {overdue ? "Overdue! Let's sort it." : "Upcoming bill"}
              {bill.paymentMethod === 'credit-card' && (
                <span className="text-xs text-[#6B46C1]"> · Via Credit Card</span>
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="font-bold text-neutral-950 text-xl">
            ${bill.amount.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}

export const BillsScreen = () => {
  const { bills, addBill, updateBill, deleteBill, markBillPaid } = useAppData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBill, setEditingBill] = useState<Bill | null>(null);
  const [formName, setFormName] = useState("");
  const [formAmount, setFormAmount] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formPaymentMethod, setFormPaymentMethod] = useState<'account' | 'credit-card'>('account');

  const openAddModal = () => {
    setEditingBill(null);
    setFormName("");
    setFormAmount("");
    setFormDate(new Date().toISOString().split('T')[0]);
    setFormPaymentMethod('account');
    setModalOpen(true);
  };

  const openEditModal = (bill: Bill) => {
    setEditingBill(bill);
    setFormName(bill.name);
    setFormAmount(bill.amount.toString());
    setFormDate(bill.dueDate);
    setFormPaymentMethod(bill.paymentMethod === 'credit-card' ? 'credit-card' : 'account');
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    if (!formName.trim() || !formAmount || !formDate) return;
    const amount = parseFloat(formAmount);
    if (isNaN(amount) || amount <= 0) return;

    const name = formName.trim();
    const iconType = deriveIconType(name);

    if (editingBill) {
      await updateBill({
        ...editingBill,
        name,
        amount,
        dueDate: formDate,
        iconType: editingBill.iconType || iconType,
        paymentMethod: formPaymentMethod,
      });
    } else {
      await addBill({
        name,
        amount,
        dueDate: formDate,
        isPaid: false,
        iconType,
        paymentMethod: formPaymentMethod,
      });
    }
    setModalOpen(false);
  };

  const sortByDate = (a: Bill, b: Bill) =>
    new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();

  const accountBills = bills
    .filter((b) => b.paymentMethod !== 'credit-card')
    .sort(sortByDate);

  const creditCardBills = bills
    .filter((b) => b.paymentMethod === 'credit-card')
    .sort(sortByDate);

  const isOverdue = (dateStr: string) => {
    const due = new Date(dateStr);
    due.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return due < today;
  };

  const renderBillList = (billList: Bill[]) =>
    billList.map((bill) => {
      const overdue = !bill.isPaid && isOverdue(bill.dueDate);
      return (
        <SwipeableBillCard
          key={bill.id}
          bill={bill}
          overdue={overdue}
          onMarkPaid={() => markBillPaid(bill.id)}
          onEdit={() => openEditModal(bill)}
        />
      );
    });

  return (
    <div className="flex flex-col min-h-screen items-start bg-white max-w-[390px] mx-auto pb-20">
      <main className="flex flex-col w-full items-start flex-1 grow">
        <div className="flex flex-col items-center gap-4 px-6 py-4 w-full">
          <div className="flex items-center justify-between w-full">
            <h1
              className="font-bold text-neutral-950 text-2xl"
              data-testid="text-bills-title"
            >
              Upcoming bills
            </h1>
          </div>

          <p className="text-sm text-[#6B7280] w-full -mt-2">
            Tap a bill to view details · Swipe left to mark as paid
          </p>

          {bills.length === 0 ? (
            <div className="text-center py-12 w-full">
              <p className="text-gray-500 mb-4">No bills yet. Add your first bill to get started!</p>
              <Button
                onClick={openAddModal}
                className="bg-[#6B46C1] text-white rounded-xl"
                data-testid="button-add-first-bill"
              >
                <Plus size={18} className="mr-1" /> Add Bill
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-5 w-full">
              {accountBills.length > 0 && (
                <div className="flex flex-col gap-3 w-full">
                  <div className="flex items-center gap-2">
                    <Home size={16} color="#6B46C1" />
                    <h2 className="text-sm font-semibold text-neutral-700 uppercase tracking-wide" data-testid="text-section-account">
                      Paid from Account
                    </h2>
                  </div>
                  {renderBillList(accountBills)}
                </div>
              )}

              {creditCardBills.length > 0 && (
                <div className="flex flex-col gap-3 w-full">
                  <div className="flex items-center gap-2">
                    <CreditCard size={16} color="#6B46C1" />
                    <h2 className="text-sm font-semibold text-neutral-700 uppercase tracking-wide" data-testid="text-section-credit-card">
                      Paid by Credit Card
                    </h2>
                  </div>
                  {renderBillList(creditCardBills)}
                </div>
              )}
            </div>
          )}

          <button
            onClick={openAddModal}
            className="w-full bg-green-100 rounded-2xl p-4 flex items-center justify-between shadow-md"
            data-testid="card-add-bill"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-green-200 flex items-center justify-center">
                <Plus size={22} color="#10B981" />
              </div>
              <div className="text-left">
                <h3 className="font-medium text-neutral-950 text-base">Add Bill</h3>
                <p className="text-sm text-[#354152]">Add a bill and your get ahead.</p>
              </div>
            </div>
            <ChevronRight size={20} color="#6B7280" />
          </button>
        </div>
      </main>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-[360px] rounded-2xl">
          <DialogHeader>
            <DialogTitle data-testid="text-modal-title">
              {editingBill ? "Edit Bill" : "Add Bill"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div>
              <label className="text-sm font-medium text-neutral-700 block mb-1">Bill Name</label>
              <Input
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="e.g., Rent, Netflix"
                className="rounded-xl"
                data-testid="input-bill-name"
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
                data-testid="input-bill-amount"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-neutral-700 block mb-1">Due Date</label>
              <Input
                type="date"
                value={formDate}
                onChange={(e) => setFormDate(e.target.value)}
                className="rounded-xl"
                data-testid="input-bill-date"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-neutral-700 block mb-1">Payment Method</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setFormPaymentMethod('account')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    formPaymentMethod === 'account'
                      ? 'bg-[#6B46C1] text-white'
                      : 'bg-gray-100 text-neutral-700'
                  }`}
                  data-testid="button-payment-account"
                >
                  <Home size={16} />
                  Account
                </button>
                <button
                  type="button"
                  onClick={() => setFormPaymentMethod('credit-card')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    formPaymentMethod === 'credit-card'
                      ? 'bg-[#6B46C1] text-white'
                      : 'bg-gray-100 text-neutral-700'
                  }`}
                  data-testid="button-payment-credit-card"
                >
                  <CreditCard size={16} />
                  Credit Card
                </button>
              </div>
            </div>
            {editingBill && (
              <Button
                variant="outline"
                className="w-full rounded-xl text-red-500 border-red-200 hover:bg-red-50"
                onClick={async () => {
                  await deleteBill(editingBill.id);
                  setModalOpen(false);
                }}
                data-testid="button-delete-bill"
              >
                <Trash2 size={16} className="mr-1" />
                Delete Bill
              </Button>
            )}
            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                className="flex-1 rounded-xl"
                onClick={() => setModalOpen(false)}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-[#6B46C1] text-white rounded-xl"
                onClick={handleSubmit}
                data-testid="button-submit-bill"
              >
                {editingBill ? "Update Bill" : "Add Bill"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <BottomNav />
    </div>
  );
};
