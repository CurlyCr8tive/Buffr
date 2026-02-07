import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import {
  type Bill,
  type AppSettings,
  loadBills,
  loadSettings,
  saveBill,
  deleteBill as dbDeleteBill,
  saveSettings,
  calculateSafeToSpend,
} from './db';

interface AppData {
  bills: Bill[];
  settings: AppSettings;
  safeToSpend: number;
  upcomingBills: Bill[];
  criticalBills: Bill[];
  loading: boolean;
  addBill: (bill: Omit<Bill, 'id'>) => Promise<void>;
  updateBill: (bill: Bill) => Promise<void>;
  deleteBill: (id: string) => Promise<void>;
  markBillPaid: (id: string) => Promise<void>;
  updateSettings: (partial: Partial<AppSettings>) => Promise<void>;
}

const AppDataContext = createContext<AppData | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [bills, setBills] = useState<Bill[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    bufferAmount: 200,
    accountBalance: 1200,
    cardBalance: 4500,
    reminderIntensity: 'gentle',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      const [loadedBills, loadedSettings] = await Promise.all([
        loadBills(),
        loadSettings(),
      ]);
      setBills(loadedBills);
      setSettings(loadedSettings);
      setLoading(false);
    }
    init();
  }, []);

  const safeToSpend = calculateSafeToSpend(
    settings.accountBalance,
    bills,
    settings.bufferAmount
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingBills = bills
    .filter((b) => !b.isPaid)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  const twoDaysOut = new Date(today.getTime() + 2 * 86400000);
  const criticalBills = upcomingBills.filter((b) => {
    const due = new Date(b.dueDate);
    return due <= twoDaysOut;
  });

  const addBill = useCallback(async (billData: Omit<Bill, 'id'>) => {
    const bill: Bill = { ...billData, id: crypto.randomUUID() };
    await saveBill(bill);
    setBills((prev) => [...prev, bill]);
  }, []);

  const updateBill = useCallback(async (bill: Bill) => {
    await saveBill(bill);
    setBills((prev) => prev.map((b) => (b.id === bill.id ? bill : b)));
  }, []);

  const deleteBillFn = useCallback(async (id: string) => {
    await dbDeleteBill(id);
    setBills((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const markBillPaid = useCallback(async (id: string) => {
    setBills((prev) => {
      const updated = prev.map((b) =>
        b.id === id ? { ...b, isPaid: true } : b
      );
      const bill = updated.find((b) => b.id === id);
      if (bill) saveBill(bill);
      return updated;
    });
  }, []);

  const updateSettingsFn = useCallback(async (partial: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      saveSettings(next);
      return next;
    });
  }, []);

  return (
    <AppDataContext.Provider
      value={{
        bills,
        settings,
        safeToSpend,
        upcomingBills,
        criticalBills,
        loading,
        addBill,
        updateBill,
        deleteBill: deleteBillFn,
        markBillPaid,
        updateSettings: updateSettingsFn,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData(): AppData {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
