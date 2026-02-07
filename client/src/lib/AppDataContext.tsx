import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import {
  type Bill,
  type AppSettings,
  type ThemeId,
  loadBills,
  loadSettings,
  saveBill,
  deleteBill as dbDeleteBill,
  saveSettings,
  calculateSafeToSpend,
  checkUnlockConditions,
  recordCheckIn,
} from './db';

interface AppData {
  bills: Bill[];
  settings: AppSettings;
  safeToSpend: number;
  upcomingBills: Bill[];
  criticalBills: Bill[];
  loading: boolean;
  pendingUnlock: 'avatar' | 'fullEdit' | null;
  dismissUnlock: () => void;
  addBill: (bill: Omit<Bill, 'id'>) => Promise<void>;
  updateBill: (bill: Bill) => Promise<void>;
  deleteBill: (id: string) => Promise<void>;
  markBillPaid: (id: string) => Promise<void>;
  updateSettings: (partial: Partial<AppSettings>) => Promise<void>;
  setTheme: (theme: ThemeId) => Promise<void>;
  doCheckIn: () => Promise<void>;
}

const AppDataContext = createContext<AppData | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [bills, setBills] = useState<Bill[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    bufferAmount: 200,
    accountBalance: 2240,
    cardBalance: 4500,
    reminderIntensity: 'gentle',
    theme: 'forest',
    checkInStreak: 0,
    lastCheckInDate: null,
    onTimePayments: 0,
    totalBillsPaid: 0,
    avatarUnlocked: false,
    fullEditUnlocked: false,
    seenAvatarUnlock: false,
    seenFullEditUnlock: false,
    primaryCardLinked: false,
    monthlyIncome: 3200,
    payFrequency: 'biweekly',
    nextPayDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    notifyBefore: 3,
  });
  const [loading, setLoading] = useState(true);
  const [pendingUnlock, setPendingUnlock] = useState<'avatar' | 'fullEdit' | null>(null);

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

  const checkAndTriggerUnlocks = useCallback((newSettings: AppSettings) => {
    const { avatarShouldUnlock, fullEditShouldUnlock } = checkUnlockConditions(newSettings);
    if (avatarShouldUnlock && !newSettings.seenAvatarUnlock) {
      newSettings = { ...newSettings, avatarUnlocked: true };
      setPendingUnlock('avatar');
    } else if (fullEditShouldUnlock && !newSettings.seenFullEditUnlock) {
      newSettings = { ...newSettings, fullEditUnlocked: true };
      setPendingUnlock('fullEdit');
    }
    return newSettings;
  }, []);

  const dismissUnlock = useCallback(async () => {
    const current = pendingUnlock;
    setPendingUnlock(null);
    if (current) {
      setSettings(prev => {
        const next = {
          ...prev,
          ...(current === 'avatar' ? { seenAvatarUnlock: true, avatarUnlocked: true } : {}),
          ...(current === 'fullEdit' ? { seenFullEditUnlock: true, fullEditUnlocked: true } : {}),
        };
        saveSettings(next);
        return next;
      });
    }
  }, [pendingUnlock]);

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

    setSettings(prev => {
      const bill = bills.find(b => b.id === id);
      const isOnTime = bill ? new Date(bill.dueDate) >= today : false;
      let next = {
        ...prev,
        totalBillsPaid: prev.totalBillsPaid + 1,
        onTimePayments: isOnTime ? prev.onTimePayments + 1 : prev.onTimePayments,
      };
      next = checkAndTriggerUnlocks(next);
      saveSettings(next);
      return next;
    });
  }, [bills, today, checkAndTriggerUnlocks]);

  const updateSettingsFn = useCallback(async (partial: Partial<AppSettings>) => {
    setSettings((prev) => {
      let next = { ...prev, ...partial };
      next = checkAndTriggerUnlocks(next);
      saveSettings(next);
      return next;
    });
  }, [checkAndTriggerUnlocks]);

  const setTheme = useCallback(async (theme: ThemeId) => {
    setSettings(prev => {
      const next = { ...prev, theme };
      saveSettings(next);
      return next;
    });
  }, []);

  const doCheckIn = useCallback(async () => {
    setSettings(prev => {
      let next = recordCheckIn(prev);
      next = checkAndTriggerUnlocks(next);
      saveSettings(next);
      return next;
    });
  }, [checkAndTriggerUnlocks]);

  return (
    <AppDataContext.Provider
      value={{
        bills,
        settings,
        safeToSpend,
        upcomingBills,
        criticalBills,
        loading,
        pendingUnlock,
        dismissUnlock,
        addBill,
        updateBill,
        deleteBill: deleteBillFn,
        markBillPaid,
        updateSettings: updateSettingsFn,
        setTheme,
        doCheckIn,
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
