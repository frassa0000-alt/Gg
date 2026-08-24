import React, { useState, useEffect } from 'react';
import { MOCK_LIVE_RECHARGES } from '../data/packages';
import { Coins, CheckCircle, Flame } from 'lucide-react';
import { Language } from '../types';

interface LiveTickerProps {
  language: Language;
}

export const LiveTicker: React.FC<LiveTickerProps> = ({ language }) => {
  const isAr = language === 'ar';
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MOCK_LIVE_RECHARGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = MOCK_LIVE_RECHARGES[index];

  return (
    <div className="w-full bg-slate-900/60 border-y border-slate-800/60 py-2 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 text-yellow-400 font-bold shrink-0">
          <Flame className="w-4 h-4 text-amber-500 animate-bounce" />
          <span className="hidden sm:inline">
            {isAr ? 'شحنات مباشرة الآن:' : 'Live Top-ups:'}
          </span>
        </div>

        <div className="flex-1 flex items-center gap-2 overflow-hidden text-slate-300">
          <span className="text-base">{current.flag}</span>
          <span className="font-semibold text-slate-100">{current.username}</span>
          <span className="text-slate-500 font-mono text-[11px]">({current.maskedId})</span>
          <span className="text-slate-400">{isAr ? 'شحن للتو' : 'just charged'}</span>
          <span className="inline-flex items-center gap-1 font-bold text-yellow-400 bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
            <Coins className="w-3 h-3" />
            {current.coins.toLocaleString()} {isAr ? 'كوينز' : 'Coins'}
          </span>
          <span className="text-slate-500 hidden md:inline">
            {isAr ? `عبر ${current.paymentName}` : `via ${current.paymentName}`}
          </span>
          <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
            <CheckCircle className="w-3 h-3" />
            {isAr ? 'تم التسليم' : 'Delivered'}
          </span>
        </div>

        <div className="text-slate-500 text-[11px] shrink-0 font-medium">
          {current.timeAgo}
        </div>
      </div>
    </div>
  );
};
