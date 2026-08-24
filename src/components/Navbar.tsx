import React from 'react';
import { Currency, Language } from '../types';
import { CURRENCY_RATES } from '../data/packages';
import { 
  Coins, 
  Search, 
  History, 
  Globe, 
  Volume2, 
  VolumeX, 
  ShieldCheck, 
  Zap,
  Sparkles
} from 'lucide-react';
import { soundManager } from '../utils/audio';

interface NavbarProps {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  soundEnabled: boolean;
  setSoundEnabled: (s: boolean) => void;
  onOpenTracker: () => void;
  onOpenHistory: () => void;
  savedOrdersCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currency,
  setCurrency,
  language,
  setLanguage,
  soundEnabled,
  setSoundEnabled,
  onOpenTracker,
  onOpenHistory,
  savedOrdersCount,
}) => {
  const isAr = language === 'ar';

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundManager.setSoundEnabled(next);
    if (next) soundManager.playClick();
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-slate-950/85 border-b border-slate-800/80">
      {/* Top Flash Announcement */}
      <div className="bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-600 text-slate-950 py-1.5 px-4 text-xs font-bold text-center flex items-center justify-center gap-2 overflow-hidden shadow-sm">
        <Sparkles className="w-4 h-4 animate-spin text-slate-950" style={{ animationDuration: '4s' }} />
        <span>
          {isAr
            ? '🔥 عرض خاص لموسم eFootball 2026: استخدم كود [ EFOOT26 ] واحصل على خصم 15% إضافي + بونص فوري!'
            : '🔥 Season Special: Use code [ EFOOT26 ] for extra 15% discount + instant bonus coins!'}
        </span>
        <span className="hidden sm:inline-block bg-slate-950 text-yellow-400 px-2 py-0.5 rounded text-[10px] uppercase font-mono tracking-wider ml-1">
          EFOOT26
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-600 p-0.5 shadow-lg shadow-yellow-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Coins className="w-6 h-6 text-yellow-400 animate-pulse" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-slate-950 rounded-full" title="خوادم الشحن متصلة"></div>
          </div>
          
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                eFootball<span className="text-yellow-400">Coins</span>
              </span>
              <span className="bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 text-[10px] font-bold px-1.5 py-0.5 rounded">
                PRO 26
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="text-emerald-400 font-medium">
                {isAr ? 'شحن فوري بالآي دي' : 'Instant ID Top-up'}
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400 hidden sm:inline">
                {isAr ? 'معتمد ورسمي 100%' : '100% Konami Gateway'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls & Utilities */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Order Tracker Button */}
          <button
            id="nav-track-order-btn"
            onClick={() => {
              soundManager.playClick();
              onOpenTracker();
            }}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 transition-all shadow-sm"
            title={isAr ? 'تتبع حالة طلبك برقم الآيدي أو الفاتورة' : 'Track Order Status'}
          >
            <Search className="w-3.5 h-3.5 text-yellow-400" />
            <span className="hidden sm:inline">{isAr ? 'تتبع الطلب' : 'Track Order'}</span>
          </button>

          {/* Saved Orders / History Button */}
          <button
            id="nav-orders-history-btn"
            onClick={() => {
              soundManager.playClick();
              onOpenHistory();
            }}
            className="relative flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 transition-all shadow-sm"
            title={isAr ? 'سجل العمليات والشحنات السابقة' : 'Order History'}
          >
            <History className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline">{isAr ? 'سجل الشحن' : 'History'}</span>
            {savedOrdersCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-yellow-500 text-slate-950 font-bold text-[10px] flex items-center justify-center">
                {savedOrdersCount}
              </span>
            )}
          </button>

          {/* Currency Switcher */}
          <div className="relative">
            <select
              id="currency-selector"
              value={currency}
              onChange={(e) => {
                soundManager.playClick();
                setCurrency(e.target.value as Currency);
              }}
              className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-yellow-400 py-2 px-2.5 rounded-lg focus:outline-none focus:border-yellow-500 cursor-pointer appearance-none pr-6 rtl:pr-2 rtl:pl-6"
            >
              {Object.keys(CURRENCY_RATES).map((cur) => (
                <option key={cur} value={cur} className="bg-slate-900 text-slate-100">
                  {cur} ({isAr ? CURRENCY_RATES[cur as Currency].symbolAr : CURRENCY_RATES[cur as Currency].symbolEn})
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-1.5 rtl:right-auto rtl:left-1.5 flex items-center text-slate-400">
              <span className="text-[10px]">▼</span>
            </div>
          </div>

          {/* Sound Effect Toggle */}
          <button
            id="sound-toggle-btn"
            onClick={toggleSound}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 transition-colors"
            title={soundEnabled ? (isAr ? 'كتم المؤثرات الصوتية' : 'Mute Sounds') : (isAr ? 'تفعيل المؤثرات الصوتية' : 'Enable Sounds')}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-yellow-400" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {/* Language Switcher */}
          <button
            id="lang-toggle-btn"
            onClick={() => {
              const next = isAr ? 'en' : 'ar';
              setLanguage(next);
              soundManager.playClick();
            }}
            className="flex items-center gap-1 text-xs font-bold px-2.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 transition-colors"
            title={isAr ? 'Switch to English' : 'التحويل للعربية'}
          >
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span>{isAr ? 'EN' : 'عربي'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
