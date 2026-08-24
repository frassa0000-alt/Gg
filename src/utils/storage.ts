import { Order, Currency, Language } from '../types';

const STORAGE_ORDERS_KEY = 'efootball_orders_v1';
const STORAGE_USER_ID_KEY = 'efootball_last_uid';
const STORAGE_CURRENCY_KEY = 'efootball_currency';
const STORAGE_LANG_KEY = 'efootball_lang';

export const getSavedOrders = (): Order[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_ORDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveOrder = (order: Order): void => {
  if (typeof window === 'undefined') return;
  try {
    const existing = getSavedOrders();
    const updated = [order, ...existing.filter(o => o.id !== order.id)].slice(0, 30);
    localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
};

export const getLastUserId = (): string => {
  if (typeof window === 'undefined') return '';
  return localStorage.getItem(STORAGE_USER_ID_KEY) || '';
};

export const setLastUserId = (uid: string): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_USER_ID_KEY, uid);
};

export const getSavedCurrency = (): Currency => {
  if (typeof window === 'undefined') return 'USD';
  return (localStorage.getItem(STORAGE_CURRENCY_KEY) as Currency) || 'USD';
};

export const setSavedCurrency = (curr: Currency): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_CURRENCY_KEY, curr);
};

export const getSavedLang = (): Language => {
  if (typeof window === 'undefined') return 'ar';
  return (localStorage.getItem(STORAGE_LANG_KEY) as Language) || 'ar';
};

export const setSavedLang = (lang: Language): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_LANG_KEY, lang);
};
