import React, { useState, useEffect } from 'react';
import { CoinPackage, Currency, Language } from '../types';
import { OFFICIAL_PACKAGES, CURRENCY_RATES, BASE_PRICE_PER_COIN_USD } from '../data/packages';
import { soundManager } from '../utils/audio';
import { 
  Coins, 
  Sparkles, 
  Sliders, 
  Flame, 
  Gift, 
  Clock, 
  Check, 
  Plus, 
  Minus,
  TrendingUp,
  Percent
} from 'lucide-react';

interface CoinPackagesCardProps {
  selectedPackage: CoinPackage | null;
  setSelectedPackage: (pkg: CoinPackage | null) => void;
  customCoins: number;
  setCustomCoins: (amount: number) => void;
  isCustomMode: boolean;
  setIsCustomMode: (custom: boolean) => void;
  currency: Currency;
  language: Language;
}

export const CoinPackagesCard: React.FC<CoinPackagesCardProps> = ({
  selectedPackage,
  setSelectedPackage,
  customCoins,
  setCustomCoins,
  isCustomMode,
  setIsCustomMode,
  currency,
  language,
}) => {
  const isAr = language === 'ar';
  const rateInfo = CURRENCY_RATES[currency];

  // Daily Deal Countdown timer simulation
  const [timeLeft, setTimeLeft] = useState({ hours: 7, minutes: 42, seconds: 18 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format currency price
  const formatPrice = (priceUSD: number) => {
    const converted = priceUSD * rateInfo.rate;
    const formatted = converted.toLocaleString(undefined, {
      minimumFractionDigits: converted < 10 ? 2 : 0,
      maximumFractionDigits: 2,
    });
    return `${formatted} ${isAr ? rateInfo.symbolAr : rateInfo.symbolEn}`;
  };

  // Calculate dynamic bonus for custom coins
  const getCustomBonus = (coins: number) => {
    if (coins < 200) return Math.round(coins * 0.1);
    if (coins < 600) return Math.round(coins * 0.15);
    if (coins < 1500) return Math.round(coins * 0.22);
    if (coins < 4000) return Math.round(coins * 0.3);
    if (coins < 8000) return Math.round(coins * 0.35);
    return Math.round(coins * 0.4);
  };

  // Calculate dynamic price for custom coins (with volume discount)
  const getCustomPriceUSD = (coins: number) => {
    let discount = 0;
    if (coins >= 10000) discount = 0.22;
    else if (coins >= 5000) discount = 0.18;
    else if (coins >= 2000) discount = 0.12;
    else if (coins >= 1000) discount = 0.08;

    const base = coins * BASE_PRICE_PER_COIN_USD;
    return Math.max(0.99, Number((base * (1 - discount)).toFixed(2)));
  };

  const handleSelectOfficialPackage = (pkg: CoinPackage) => {
    soundManager.playCoin();
    setIsCustomMode(false);
    setSelectedPackage(pkg);
  };

  const handleCustomCoinChange = (val: number) => {
    const clamped = Math.max(50, Math.min(100000, Math.round(val)));
    setCustomCoins(clamped);
    if (!isCustomMode) {
      setIsCustomMode(true);
    }
  };

  const quickCoinAdds = [100, 500, 1000, 2500, 5000, 10000];

  const customBonusCoins = getCustomBonus(customCoins);
  const customPriceUSD = getCustomPriceUSD(customCoins);
  const customTotalCoins = customCoins + customBonusCoins;

  return (
    <div id="step-coins-selection" className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
      {/* Step Header */}
      <div className="flex items-center justify-between gap-3 mb-5 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-yellow-500 text-slate-950 font-black flex items-center justify-center text-sm shadow-md shadow-yellow-500/20">
            2
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
              <Coins className="w-5 h-5 text-yellow-400" />
              {isAr ? 'تحديد كمية الكوينز أو اختيار باقة' : 'Select Coin Amount or Bundle'}
            </h2>
            <p className="text-xs text-slate-400">
              {isAr ? 'اختر باقة معتمدة أو حدد أي عدد كوينز تريده مع بونص فوري' : 'Choose an official pack or enter any custom coin amount with instant bonus'}
            </p>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            id="tab-official-packages"
            onClick={() => {
              soundManager.playClick();
              setIsCustomMode(false);
              if (!selectedPackage) setSelectedPackage(OFFICIAL_PACKAGES[3]);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              !isCustomMode
                ? 'bg-yellow-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'الباقات الجاهزة' : 'Preset Packs'}
          </button>
          <button
            id="tab-custom-coins"
            onClick={() => {
              soundManager.playClick();
              setIsCustomMode(true);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
              isCustomMode
                ? 'bg-yellow-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{isAr ? 'تحديد مخصص' : 'Custom Amount'}</span>
          </button>
        </div>
      </div>

      {/* Daily Flash Deal Banner */}
      <div className="mb-5 p-3 sm:p-4 rounded-xl bg-gradient-to-r from-amber-500/20 via-yellow-500/10 to-transparent border border-yellow-500/30 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center shrink-0">
            <Flame className="w-6 h-6 text-yellow-400 animate-pulse" />
          </div>
          <div>
            <div className="text-xs sm:text-sm font-extrabold text-yellow-300 flex items-center gap-1.5">
              <span>{isAr ? '⚡ عرض مضاعفة الكوينز (Double Bonus Event)' : '⚡ Double Bonus Rush Event'}</span>
              <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded uppercase">
                HOT
              </span>
            </div>
            <p className="text-[11px] text-slate-300 mt-0.5">
              {isAr ? 'جميع الباقات تشمل كوينز إضافية مجانية تصل إلى +40% تسليم فوري في الصندوق' : 'All packages include free bonus coins up to +40% delivered instantly'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-800 shrink-0 text-xs">
          <Clock className="w-3.5 h-3.5 text-yellow-400" />
          <span className="text-slate-400">{isAr ? 'ينتهي خلال:' : 'Ends in:'}</span>
          <span className="font-mono font-bold text-yellow-400">
            {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Mode A: Custom Coin Amount Input & Slider (User Requested) */}
      {isCustomMode ? (
        <div className="space-y-6 bg-slate-950/80 border border-yellow-500/30 rounded-2xl p-5 shadow-inner">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                {isAr ? 'حاسبة الشحن المخصص للكوينز' : 'Custom Coins Calculator'}
              </span>
              <h3 className="text-base font-extrabold text-slate-100 mt-0.5">
                {isAr ? 'كم عدد الكوينز التي تريد تحويلها لحسابك؟' : 'How many coins do you want to transfer?'}
              </h3>
            </div>

            {/* Total Coins Result Pill */}
            <div className="bg-yellow-500/10 border border-yellow-500/40 rounded-xl px-4 py-2 text-right rtl:text-right text-left">
              <div className="text-[11px] text-slate-400">{isAr ? 'إجمالي ما سيصلك في اللعبة:' : 'Total coins in game:'}</div>
              <div className="text-lg font-black text-yellow-400 flex items-center gap-1 justify-end">
                <Coins className="w-4 h-4 text-yellow-400" />
                <span>{customTotalCoins.toLocaleString()}</span>
                <span className="text-xs text-yellow-300/80">({customCoins.toLocaleString()} + {customBonusCoins.toLocaleString()} {isAr ? 'بونص' : 'Bonus'})</span>
              </div>
            </div>
          </div>

          {/* Interactive Numeric Field + Stepper Controls */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-2">
              {isAr ? 'اكتب العدد المطلوب أو اسحب المؤشر:' : 'Enter exact quantity or use slider:'}
            </label>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleCustomCoinChange(customCoins - 100)}
                className="w-12 h-12 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center justify-center border border-slate-700 transition-colors shrink-0 text-lg"
              >
                <Minus className="w-5 h-5" />
              </button>

              <div className="relative flex-1">
                <input
                  id="custom-coins-number-input"
                  type="number"
                  min="50"
                  max="100000"
                  step="50"
                  value={customCoins}
                  onChange={(e) => handleCustomCoinChange(Number(e.target.value))}
                  className="w-full bg-slate-900 border-2 border-yellow-500/60 focus:border-yellow-400 rounded-xl py-3 px-4 text-center font-mono font-black text-2xl text-yellow-400 focus:outline-none shadow-inner"
                />
                <span className="absolute right-4 rtl:right-auto rtl:left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 pointer-events-none">
                  {isAr ? 'كوينز eFootball' : 'Coins'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleCustomCoinChange(customCoins + 100)}
                className="w-12 h-12 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center justify-center border border-slate-700 transition-colors shrink-0 text-lg"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Range Slider */}
          <div>
            <input
              id="custom-coins-range-slider"
              type="range"
              min="100"
              max="25000"
              step="100"
              value={customCoins}
              onChange={(e) => handleCustomCoinChange(Number(e.target.value))}
              className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-yellow-400"
            />
            <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-1">
              <span>100</span>
              <span>5,000</span>
              <span>10,000</span>
              <span>15,000</span>
              <span>25,000+</span>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div>
            <div className="text-xs text-slate-400 font-medium mb-2">
              {isAr ? 'أرقام سريعة شائعة:' : 'Quick shortcuts:'}
            </div>
            <div className="flex flex-wrap gap-2">
              {quickCoinAdds.map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => {
                    soundManager.playCoin();
                    handleCustomCoinChange(amount);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                    customCoins === amount
                      ? 'bg-yellow-500 text-slate-950 border-yellow-400 shadow-sm'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  +{amount.toLocaleString()} {isAr ? 'كوين' : ''}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Calculation Breakdown Card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-center">
              <div className="text-xs text-slate-400 mb-1">{isAr ? 'الكوينز الأساسية' : 'Base Coins'}</div>
              <div className="text-base font-extrabold text-slate-100 font-mono">
                {customCoins.toLocaleString()}
              </div>
            </div>

            <div className="bg-slate-900 p-3 rounded-xl border border-emerald-500/30 text-center">
              <div className="text-xs text-emerald-400 mb-1 flex items-center justify-center gap-1">
                <Gift className="w-3.5 h-3.5" />
                <span>{isAr ? 'هدية بونص مجاني' : 'Free Bonus'}</span>
              </div>
              <div className="text-base font-extrabold text-emerald-400 font-mono">
                +{customBonusCoins.toLocaleString()}
              </div>
            </div>

            <div className="bg-slate-900 p-3 rounded-xl border border-yellow-500/30 text-center">
              <div className="text-xs text-yellow-400 mb-1">{isAr ? 'السعر المقدر' : 'Estimated Price'}</div>
              <div className="text-base font-black text-yellow-400 font-mono">
                {formatPrice(customPriceUSD)}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mode B: Official Standard Bundles Grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {OFFICIAL_PACKAGES.map((pkg) => {
            const isSelected = selectedPackage?.id === pkg.id && !isCustomMode;
            const totalWithBonus = pkg.coins + pkg.bonusCoins;

            return (
              <button
                type="button"
                key={pkg.id}
                id={`package-btn-${pkg.id}`}
                onClick={() => handleSelectOfficialPackage(pkg)}
                className={`group relative flex flex-col justify-between p-3.5 sm:p-4 rounded-2xl border text-right rtl:text-right text-left transition-all overflow-hidden ${
                  isSelected
                    ? 'bg-gradient-to-b from-yellow-500/20 via-slate-900 to-slate-950 border-yellow-400 shadow-lg shadow-yellow-500/20 scale-[1.02]'
                    : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                {/* Popular / Best Value Ribbon */}
                {pkg.isPopular && (
                  <div className="absolute top-0 right-0 rtl:right-auto rtl:left-0 bg-red-600 text-white text-[9px] font-black px-2 py-0.5 rounded-bl-lg rtl:rounded-bl-none rtl:rounded-br-lg uppercase tracking-wider">
                    {isAr ? 'الأكثر طلباً' : 'POPULAR'}
                  </div>
                )}
                {pkg.isBestValue && (
                  <div className="absolute top-0 right-0 rtl:right-auto rtl:left-0 bg-amber-500 text-slate-950 text-[9px] font-black px-2 py-0.5 rounded-bl-lg rtl:rounded-bl-none rtl:rounded-br-lg uppercase tracking-wider">
                    {isAr ? 'أفضل توفير' : 'BEST VALUE'}
                  </div>
                )}

                {/* Coin Icon & Amount */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-400 group-hover:scale-110 transition-transform">
                      <Coins className="w-6 h-6" />
                    </div>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-yellow-500 text-slate-950 flex items-center justify-center">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    )}
                  </div>

                  {/* Main Coins */}
                  <div className="text-xl sm:text-2xl font-black text-slate-100 font-mono tracking-tight flex items-baseline gap-1">
                    <span>{pkg.coins.toLocaleString()}</span>
                    <span className="text-xs text-yellow-400 font-bold">{isAr ? 'كوينز' : 'Coins'}</span>
                  </div>

                  {/* Bonus Tag */}
                  {pkg.bonusCoins > 0 && (
                    <div className="inline-flex items-center gap-1 mt-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                      <Gift className="w-3 h-3" />
                      <span>+{pkg.bonusCoins.toLocaleString()} {isAr ? 'بونص مجاني' : 'Free Bonus'}</span>
                    </div>
                  )}

                  {/* Package Description Tag */}
                  <div className="text-[11px] text-slate-400 mt-2 line-clamp-1">
                    {isAr ? pkg.badgeAr : pkg.badgeEn}
                  </div>
                </div>

                {/* Price Footer */}
                <div className="mt-4 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  <div className="text-sm sm:text-base font-extrabold text-yellow-400 font-mono">
                    {formatPrice(pkg.priceUSD)}
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">
                    ={totalWithBonus.toLocaleString()}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
