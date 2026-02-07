import { openDB, type IDBPDatabase } from 'idb';

export interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  isPaid: boolean;
  category?: string;
  iconType?: string;
  paymentMethod?: 'account' | 'credit-card';
}

export interface AppSettings {
  bufferAmount: number;
  accountBalance: number;
  cardBalance: number;
  reminderIntensity: 'gentle' | 'persistent';
}

const DB_NAME = 'buffr-db';
const DB_VERSION = 5;
const DATA_VERSION_KEY = 'data_v';
const CURRENT_DATA_VERSION = 5;

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (db.objectStoreNames.contains('bills')) {
          db.deleteObjectStore('bills');
        }
        if (db.objectStoreNames.contains('settings')) {
          db.deleteObjectStore('settings');
        }
        db.createObjectStore('bills', { keyPath: 'id' });
        db.createObjectStore('settings');
      },
    });
  }
  return dbPromise;
}

async function ensureDataVersion(): Promise<boolean> {
  const db = await getDB();
  const storedVersion = await db.get('settings', DATA_VERSION_KEY);
  if (storedVersion === CURRENT_DATA_VERSION) return false;
  const tx = db.transaction('bills', 'readwrite');
  const store = tx.objectStore('bills');
  await store.clear();
  await tx.done;
  const stx = db.transaction('settings', 'readwrite');
  const sstore = stx.objectStore('settings');
  await sstore.clear();
  await sstore.put(CURRENT_DATA_VERSION, DATA_VERSION_KEY);
  await stx.done;
  return true;
}

const DEFAULT_SETTINGS: AppSettings = {
  bufferAmount: 200,
  accountBalance: 2240,
  cardBalance: 4500,
  reminderIntensity: 'gentle',
};

const DEFAULT_BILLS: Bill[] = [
  {
    id: '1',
    name: 'Rent',
    amount: 1500,
    dueDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
    isPaid: false,
    category: 'housing',
    iconType: 'home',
  },
  {
    id: '2',
    name: 'Utilities',
    amount: 200,
    dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    isPaid: false,
    category: 'utilities',
    iconType: 'zap',
    paymentMethod: 'credit-card',
  },
  {
    id: '3',
    name: 'Credit Card',
    amount: 32,
    dueDate: new Date(Date.now() - 1 * 86400000).toISOString().split('T')[0],
    isPaid: false,
    category: 'finance',
    iconType: 'credit-card',
  },
  {
    id: '4',
    name: 'Netflix',
    amount: 7.99,
    dueDate: new Date(Date.now() + 12 * 86400000).toISOString().split('T')[0],
    isPaid: false,
    category: 'entertainment',
    iconType: 'netflix',
    paymentMethod: 'credit-card',
  },
  {
    id: '5',
    name: 'Storage',
    amount: 80,
    dueDate: new Date(Date.now() + 15 * 86400000).toISOString().split('T')[0],
    isPaid: false,
    category: 'services',
    iconType: 'dollar',
    paymentMethod: 'credit-card',
  },
];

export async function loadSettings(): Promise<AppSettings> {
  await ensureDataVersion();
  const db = await getDB();
  const stored = await db.get('settings', 'current');
  if (stored) return stored as AppSettings;
  await db.put('settings', DEFAULT_SETTINGS, 'current');
  return DEFAULT_SETTINGS;
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  const db = await getDB();
  await db.put('settings', settings, 'current');
}

export async function loadBills(): Promise<Bill[]> {
  const db = await getDB();
  const bills = await db.getAll('bills');
  if (bills.length === 0) {
    for (const bill of DEFAULT_BILLS) {
      await db.put('bills', bill);
    }
    return DEFAULT_BILLS;
  }
  return bills as Bill[];
}

export async function saveBill(bill: Bill): Promise<void> {
  const db = await getDB();
  await db.put('bills', bill);
}

export async function deleteBill(id: string): Promise<void> {
  const db = await getDB();
  await db.delete('bills', id);
}

export function calculateSafeToSpend(
  accountBalance: number,
  bills: Bill[],
  bufferAmount: number
): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const thirtyDaysOut = new Date(today.getTime() + 30 * 86400000);

  const unpaidTotal = bills
    .filter((bill) => {
      const due = new Date(bill.dueDate);
      return !bill.isPaid && due <= thirtyDaysOut;
    })
    .reduce((sum, bill) => sum + bill.amount, 0);

  return accountBalance - unpaidTotal - bufferAmount;
}
