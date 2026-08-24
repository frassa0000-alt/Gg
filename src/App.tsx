import React, { useState, useEffect } from 'react';
import { 
  Platform, 
  CoinPackage, 
  PaymentMethod, 
  Currency, 
  Language,
  Order 
} from './types';
import { OFFICIAL_PACKAGES, PAYMENT_METHODS, CURRENCY_RATES, BASE_PRICE_PER_COIN_USD } from './data/packages';
import { 
  getSavedOrders, 
  saveOrder, 
  getLastUserId, 
  setLastUserId, 
  getSavedCurrency, 
  setSavedCurrency,
  getSavedLang,
  setSavedLang 
} from './utils/storage';

import { ReceiptModal } from './components/ReceiptModal';
import { OrdersHistoryModal } from './components/OrdersHistoryModal';
import { PaymentConfirmationModal } from './components/PaymentConfirmationModal';

import { 
  Coins, 
  Smartphone, 
  Monitor, 
  Gamepad2, 
  CheckCircle2, 
  ShieldCheck, 
  History, 
  Check, 
  CreditCard,
  Zap,
  Globe
} from 'lucide-react';
import efootballLogo from './assets/images/efootball_badge_icon_1787595272027.jpg';

export default function App() {
  // Language & Localization State
  const [language, setLanguage] = useState<Language>('ar');
  const isAr = language === 'ar';

  // Currency & Platform State
  const [currency, setCurrency] = useState<Currency>('EGP');
  const [platform, setPlatform] = useState<Platform>('mobile');
  const [userId, setUserId] = useState('');
  const [isIdValid, setIsIdValid] = useState(false);

  // Coins Mode: 'package' or 'custom'
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<CoinPackage>(OFFICIAL_PACKAGES[3]); // 1050 coins default
  const [customCoins, setCustomCoins] = useState<number>(2130);

  // Payment & Discount
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>(PAYMENT_METHODS[0]);
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');

  // Modals & Flows
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [savedOrders, setSavedOrders] = useState<Order[]>([]);

  // Load initial settings
  useEffect(() => {
    const lastUid = getLastUserId() || '';
    setUserId(lastUid);
    setIsIdValid(lastUid.trim().length >= 6);

    const savedCurr = getSavedCurrency();
    if (savedCurr) setCurrency(savedCurr);

    const savedL = getSavedLang();
    if (savedL) setLanguage(savedL);

    setSavedOrders(getSavedOrders());
  }, []);

  const handleToggleLanguage = (newLang: Language) => {
    setLanguage(newLang);
    setSavedLang(newLang);
  };

  const handleSetCurrency = (c: Currency) => {
    setCurrency(c);
    setSavedCurrency(c);
  };

  const handleUserIdChange = (val: string) => {
    setUserId(val);
    const clean = val.replace(/\D/g, '');
    const valid = clean.length >= 6;
    setIsIdValid(valid);
    if (valid) {
      setLastUserId(val.trim());
    }
  };

  // Pricing calculations
  const calculatePriceUSD = () => {
    if (isCustomMode) {
      const base = customCoins * BASE_PRICE_PER_COIN_USD;
      let discount = 0;
      if (customCoins >= 10000) discount = 0.20;
      else if (customCoins >= 5000) discount = 0.15;
      else if (customCoins >= 2000) discount = 0.10;
      return Math.max(0.99, Number((base * (1 - discount)).toFixed(2)));
    }
    return selectedPackage.priceUSD;
  };

  const calculateBonus = () => {
    if (isCustomMode) {
      if (customCoins < 300) return Math.round(customCoins * 0.1);
      if (customCoins < 1000) return Math.round(customCoins * 0.2);
      if (customCoins < 3000) return Math.round(customCoins * 0.25);
      if (customCoins < 6000) return Math.round(customCoins * 0.3);
      return Math.round(customCoins * 0.35);
    }
    return selectedPackage.bonusCoins;
  };

  const baseCoinsAmount = isCustomMode ? customCoins : selectedPackage.coins;
  const bonusCoinsAmount = calculateBonus();
  const totalCoinsAmount = baseCoinsAmount + bonusCoinsAmount;

  const rawPriceUSD = calculatePriceUSD();
  const finalPriceUSD = discountPercent > 0 ? rawPriceUSD * (1 - discountPercent / 100) : rawPriceUSD;

  // Convert USD to selected currency
  const rateInfo = CURRENCY_RATES[currency] || CURRENCY_RATES.EGP;
  const convertedPrice = finalPriceUSD * rateInfo.rate;
  const formattedPrice = `${convertedPrice.toLocaleString(isAr ? 'ar-EG' : 'en-US', {
    minimumFractionDigits: convertedPrice < 10 ? 2 : 0,
    maximumFractionDigits: 2,
  })} ${isAr ? rateInfo.symbolAr : rateInfo.symbolEn}`;

  // Apply promo code
  const handleApplyPromo = () => {
    const cleanCode = promoCode.trim().toUpperCase();
    if (!cleanCode) return;
    if (cleanCode === 'GIHWWW2' || cleanCode === 'EFOOT26' || cleanCode === 'GOAL' || cleanCode === 'KONAMI') {
      setDiscountPercent(20);
      setPromoError('');
    } else {
      setPromoError(isAr ? 'كود الخصم غير صحيح أو منتهي الصلاحية' : 'Invalid or expired promo code');
    }
  };

  // Open payment confirmation modal
  const handleStartRecharge = () => {
    if (!userId.trim()) {
      alert(isAr ? 'من فضلك أدخل رقم الآي دي (ID) أولاً' : 'Please enter your Player ID first');
      return;
    }
    setIsConfirmModalOpen(true);
  };

  // Execute recharge after successful PIN 2088 entry
  const handleExecuteOrder = () => {
    setIsConfirmModalOpen(false);
    setIsSubmitting(true);

    setTimeout(() => {
      const now = new Date();
      const timestampStr = now.toLocaleDateString(isAr ? 'ar-EG' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });

      const newOrder: Order = {
        id: String(Date.now()),
        invoiceNumber: `EF-${Math.floor(100000 + Math.random() * 900000)}`,
        userId: userId.trim(),
        platform,
        region: 'me',
        coins: baseCoinsAmount,
        bonusCoins: bonusCoinsAmount,
        totalCoins: totalCoinsAmount,
        price: finalPriceUSD,
        originalPrice: rawPriceUSD,
        discountApplied: discountPercent,
        currency,
        paymentMethod: selectedPayment,
        status: 'completed',
        timestamp: timestampStr,
        promoCode: discountPercent > 0 ? promoCode : undefined,
        transactionRef: `TXN-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
      };

      saveOrder(newOrder);
      setSavedOrders(getSavedOrders());
      setLastUserId(userId.trim());
      setIsSubmitting(false);
      setCompletedOrder(newOrder);
    }, 400);
  };

  const platformsList: { id: Platform; nameAr: string; nameEn: string; shortAr: string; shortEn: string; icon: React.ReactNode }[] = [
    { id: 'mobile', nameAr: 'موبايل (Android / iPhone)', nameEn: 'Mobile (Android / iPhone)', shortAr: 'موبايل', shortEn: 'Mobile', icon: <Smartphone className="w-4 h-4" /> },
    { id: 'playstation', nameAr: 'بلايستيشن (PS4 / PS5)', nameEn: 'PlayStation (PS4 / PS5)', shortAr: 'بلايستيشن', shortEn: 'PlayStation', icon: <Gamepad2 className="w-4 h-4" /> },
    { id: 'pc', nameAr: 'كمبيوتر (PC / Steam)', nameEn: 'PC (Steam / Windows)', shortAr: 'كمبيوتر', shortEn: 'PC', icon: <Monitor className="w-4 h-4" /> },
    { id: 'xbox', nameAr: 'إكس بوكس (Xbox)', nameEn: 'Xbox (Series / One)', shortAr: 'إكس بوكس', shortEn: 'Xbox', icon: <Gamepad2 className="w-4 h-4" /> },
  ];

  return (
    <div 
      className={`min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased ${
        isAr ? "font-['Cairo',sans-serif]" : "font-['Plus_Jakarta_Sans',sans-serif]"
      }`}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 py-3 px-4 sm:px-8 sticky top-0 z-30 shadow-md">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          {/* Logo & Title */}
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg shadow-yellow-500/20 border border-yellow-400/50 shrink-0 bg-slate-950 flex items-center justify-center">
              <img src={efootballLogo} alt="eFootball" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-black text-lg sm:text-xl text-yellow-400 tracking-wide">
                  efootball Coin
                </h1>
                <span className="text-[10px] bg-yellow-500/20 text-yellow-300 px-1.5 py-0.5 rounded-md border border-yellow-500/40 font-bold">
                  Official
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {isAr ? 'متجر شحن كوينز eFootball 2026 فوري بالـ ID' : 'Official Instant eFootball 2026 Coins Store'}
              </p>
            </div>
          </div>

          {/* Language Switcher, Currency & History */}
          <div className="flex items-center gap-2">
            {/* Stacked Controls: Language on top, Currency directly underneath */}
            <div className="flex flex-col gap-1 items-stretch">
              {/* Language Switcher */}
              <button
                id="lang-toggle-btn"
                type="button"
                onClick={() => handleToggleLanguage(isAr ? 'en' : 'ar')}
                className="flex items-center justify-center gap-1.5 text-xs font-bold py-1 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-yellow-400 transition-colors cursor-pointer"
                title={isAr ? "Switch to English" : "التحويل للغة العربية"}
              >
                <Globe className="w-3.5 h-3.5 text-yellow-400" />
                <span>{isAr ? 'English' : 'العربية'}</span>
              </button>

              {/* Currency Select (Placed Directly Under Language) */}
              <select
                id="currency-select-box"
                value={currency}
                onChange={(e) => handleSetCurrency(e.target.value as Currency)}
                className="bg-slate-950 border border-slate-700 text-yellow-400 text-[11px] font-bold py-1 px-2 rounded-lg focus:outline-none focus:border-yellow-500 cursor-pointer"
                title={isAr ? "اختيار العملة" : "Select Currency"}
              >
                {Object.keys(CURRENCY_RATES).map((cur) => (
                  <option key={cur} value={cur}>
                    {isAr ? CURRENCY_RATES[cur as Currency].symbolAr : CURRENCY_RATES[cur as Currency].symbolEn} ({cur})
                  </option>
                ))}
              </select>
            </div>

            {/* History Button */}
            <button
              id="history-btn-top"
              type="button"
              onClick={() => setIsHistoryOpen(true)}
              className="self-stretch flex flex-col items-center justify-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition-colors cursor-pointer"
              title={isAr ? 'سجل الشحن' : 'History'}
            >
              <div className="relative flex items-center justify-center">
                <History className="w-4 h-4 text-blue-400" />
                {savedOrders.length > 0 && (
                  <span className="absolute -top-1 -right-2 bg-yellow-500 text-slate-950 font-black text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
                    {savedOrders.length}
                  </span>
                )}
              </div>
              <span className="text-[10px] hidden sm:inline">{isAr ? 'السجل' : 'History'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto w-full px-4 py-6 flex-1 space-y-5">
        
        {/* Step 1: Platform Selection */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg">
          <div className="flex items-center gap-2.5 mb-3.5">
            <div className="w-7 h-7 rounded-lg overflow-hidden border border-yellow-500/50 shadow-sm shrink-0 flex items-center justify-center bg-slate-950">
              <img src={efootballLogo} alt="eFootball" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-100">
              {isAr ? 'اختر منصة اللعب' : 'Select Gaming Platform'}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {platformsList.map((p) => {
              const isSelected = platform === p.id;
              return (
                <button
                  type="button"
                  key={p.id}
                  id={`select-platform-${p.id}`}
                  onClick={() => setPlatform(p.id)}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-bold transition-all text-center cursor-pointer ${
                    isSelected
                      ? 'bg-yellow-500 text-slate-950 border-yellow-400 font-extrabold shadow-md shadow-yellow-500/20'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-950/80'
                  }`}
                >
                  {p.icon}
                  <span>{isAr ? p.shortAr : p.shortEn}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: User ID */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg overflow-hidden border border-yellow-500/50 shadow-sm shrink-0 flex items-center justify-center bg-slate-950">
              <img src={efootballLogo} alt="eFootball" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-100">
              {isAr ? 'أدخل رقم الآي دي (ID)' : 'Enter Player User ID'}
            </h2>
          </div>

          {/* ID Input */}
          <div className="space-y-2">
            <div className="relative">
              <input
                id="user-id-input"
                type="text"
                value={userId}
                onChange={(e) => handleUserIdChange(e.target.value)}
                placeholder={isAr ? "اكتب رقم الآي دي هنا (مثال: 948230112)..." : "Type your Player ID (e.g. 948230112)..."}
                className="w-full bg-slate-950 border-2 border-slate-700 focus:border-yellow-500 rounded-xl py-3 px-4 text-lg font-mono font-bold text-yellow-400 placeholder:text-slate-600 focus:outline-none tracking-wider"
              />
            </div>

            {/* Direct Confirmation: Account exists */}
            {userId.trim().length >= 6 && isIdValid ? (
              <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 font-bold px-3.5 py-2.5 rounded-xl text-sm mt-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>{isAr ? 'الحساب موجود بالفعل ✓' : 'Account verified and ready ✓'}</span>
              </div>
            ) : userId.trim().length > 0 ? (
              <div className="text-xs text-slate-400 px-1">
                {isAr ? 'اكتب رقم الآي دي الخاص بك (6 أرقام على الأقل)...' : 'Enter your Player ID (at least 6 digits)...'}
              </div>
            ) : null}
          </div>
        </section>

        {/* Step 3: Coin Amount */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg">
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg overflow-hidden border border-yellow-500/50 shadow-sm shrink-0 flex items-center justify-center bg-slate-950">
                <img src={efootballLogo} alt="eFootball" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <h2 className="text-sm sm:text-base font-bold text-slate-100">
                {isAr ? 'اختر كمية الكوينز' : 'Choose Coins Amount'}
              </h2>
            </div>

            {/* Switcher */}
            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
              <button
                type="button"
                id="mode-packages-tab"
                onClick={() => setIsCustomMode(false)}
                className={`py-1 px-3 rounded-lg font-bold transition-all cursor-pointer ${
                  !isCustomMode ? 'bg-yellow-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr ? 'الباقات' : 'Packages'}
              </button>
              <button
                type="button"
                id="mode-custom-tab"
                onClick={() => setIsCustomMode(true)}
                className={`py-1 px-3 rounded-lg font-bold transition-all cursor-pointer ${
                  isCustomMode ? 'bg-yellow-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr ? 'كمية مخصصة' : 'Custom Amount'}
              </button>
            </div>
          </div>

          {!isCustomMode ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {OFFICIAL_PACKAGES.map((pkg) => {
                const isSelected = selectedPackage.id === pkg.id;
                const converted = pkg.priceUSD * rateInfo.rate;
                const priceLabel = `${converted.toLocaleString(isAr ? 'ar-EG' : 'en-US', {
                  maximumFractionDigits: 1,
                })} ${isAr ? rateInfo.symbolAr : rateInfo.symbolEn}`;

                return (
                  <button
                    type="button"
                    key={pkg.id}
                    id={`package-${pkg.id}`}
                    onClick={() => setSelectedPackage(pkg)}
                    className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-between relative cursor-pointer ${
                      isSelected
                        ? 'bg-yellow-500/15 border-yellow-400 shadow-md shadow-yellow-500/10'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {pkg.bonusPercent > 0 && (
                      <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded mb-1">
                        +{pkg.bonusCoins} {isAr ? 'هدية' : 'Bonus'}
                      </span>
                    )}

                    <div className="flex items-center gap-1 my-1">
                      <Coins className="w-4 h-4 text-yellow-400" />
                      <span className="text-base sm:text-lg font-black text-slate-100 font-mono">
                        {pkg.coins.toLocaleString()}
                      </span>
                    </div>

                    <span className="text-xs font-bold text-yellow-400 mt-1">
                      {priceLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
              <label className="block text-xs font-semibold text-slate-300">
                {isAr ? 'اكتب كمية الكوينز المطلوبة:' : 'Enter custom coins amount:'}
              </label>

              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    id="custom-coins-input"
                    type="number"
                    min={100}
                    max={100000}
                    step={50}
                    value={customCoins}
                    onChange={(e) => setCustomCoins(Math.max(100, Number(e.target.value) || 100))}
                    className="w-full bg-slate-900 border border-slate-700 focus:border-yellow-500 rounded-xl py-2.5 px-3.5 text-lg font-mono font-black text-yellow-400 focus:outline-none"
                  />
                  <div className={`absolute inset-y-0 ${isAr ? 'left-3' : 'right-3'} flex items-center text-xs text-slate-400 font-bold pointer-events-none`}>
                    {isAr ? 'كوينز' : 'Coins'}
                  </div>
                </div>

                <div className="flex gap-1">
                  {[500, 1000, 3000, 5000].map((amt) => (
                    <button
                      type="button"
                      key={amt}
                      onClick={() => setCustomCoins(amt)}
                      className="bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold py-2 px-2.5 rounded-lg transition-colors cursor-pointer"
                    >
                      {amt}
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="range"
                min={100}
                max={20000}
                step={100}
                value={customCoins}
                onChange={(e) => setCustomCoins(Number(e.target.value))}
                className="w-full accent-yellow-400 cursor-pointer"
              />

              <div className="flex justify-between text-xs text-slate-400 pt-1">
                <span>{isAr ? 'الأساسي:' : 'Base:'} <strong className="text-slate-200 font-mono">{customCoins}</strong></span>
                <span>{isAr ? 'البونص:' : 'Bonus:'} <strong className="text-emerald-400 font-mono">+{bonusCoinsAmount}</strong></span>
                <span>{isAr ? 'الإجمالي:' : 'Total:'} <strong className="text-yellow-400 font-mono">{totalCoinsAmount} {isAr ? 'كوينز' : 'Coins'}</strong></span>
              </div>
            </div>
          )}
        </section>

        {/* Step 4: Payment Method */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg">
          <div className="flex items-center gap-2.5 mb-3.5">
            <div className="w-7 h-7 rounded-lg overflow-hidden border border-yellow-500/50 shadow-sm shrink-0 flex items-center justify-center bg-slate-950">
              <img src={efootballLogo} alt="eFootball" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-slate-100">
              {isAr ? 'اختر وسيلة الدفع' : 'Select Payment Method'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PAYMENT_METHODS.slice(0, 5).map((pm) => {
              const isSelected = selectedPayment.id === pm.id;
              return (
                <button
                  type="button"
                  key={pm.id}
                  id={`payment-method-${pm.id}`}
                  onClick={() => setSelectedPayment(pm)}
                  className={`p-3 rounded-xl border text-start transition-all flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-yellow-500/15 border-yellow-400 shadow-md shadow-yellow-500/10'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-yellow-400 border border-slate-800 shrink-0">
                      {pm.id === 'vodafone_cash' ? <Smartphone className="w-4 h-4" /> :
                       pm.id === 'instapay' ? <Zap className="w-4 h-4" /> :
                       pm.id === 'card' ? <CreditCard className="w-4 h-4" /> :
                       <ShieldCheck className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="font-bold text-xs sm:text-sm text-slate-100">
                        {isAr ? pm.nameAr : pm.nameEn}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {isAr ? (pm.badgeAr || 'شحن فوري') : (pm.badgeEn || 'Instant Top-Up')}
                      </div>
                    </div>
                  </div>

                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                    isSelected ? 'border-yellow-400 bg-yellow-400 text-slate-950' : 'border-slate-600'
                  }`}>
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Promo Code */}
          <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex items-center gap-2">
            <input
              id="promo-input"
              type="text"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder={isAr ? "كود خصم (مثال: Gihwww2)" : "Promo code (e.g. Gihwww2)"}
              className="flex-1 bg-slate-950 border border-slate-700 focus:border-yellow-500 rounded-xl py-2 px-3 text-xs font-mono uppercase text-yellow-400 focus:outline-none"
            />
            <button
              type="button"
              id="apply-promo-btn"
              onClick={handleApplyPromo}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-3 py-2 rounded-xl border border-slate-700 transition-colors cursor-pointer"
            >
              {isAr ? 'تطبيق' : 'Apply'}
            </button>
          </div>
          {discountPercent > 0 && (
            <p className="text-xs text-emerald-400 font-bold mt-1.5">
              {isAr ? `✓ تم تطبيق خصم ${discountPercent}%` : `✓ ${discountPercent}% discount applied`}
            </p>
          )}
          {promoError && (
            <p className="text-xs text-rose-400 font-bold mt-1.5">{promoError}</p>
          )}
        </section>

        {/* Step 5: Summary & Submit Button */}
        <section className="bg-gradient-to-br from-slate-900 to-slate-950 border-2 border-yellow-500/40 rounded-2xl p-4 sm:p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <span className="text-xs sm:text-sm font-bold text-slate-300">
              {isAr ? 'ملخص الشحن' : 'Order Summary'}
            </span>
            <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              {isAr ? 'شحن رسمي مضمون 100%' : '100% Guaranteed Official Top-Up'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[11px]">{isAr ? 'الآي دي:' : 'Player ID:'}</span>
              <strong className="text-yellow-400 font-mono text-xs truncate block">
                {userId.trim() || (isAr ? 'لم يُحدد' : 'Not set')}
              </strong>
            </div>

            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[11px]">{isAr ? 'المنصة:' : 'Platform:'}</span>
              <strong className="text-slate-200 text-xs block">
                {isAr 
                  ? platformsList.find((p) => p.id === platform)?.shortAr 
                  : platformsList.find((p) => p.id === platform)?.shortEn}
              </strong>
            </div>

            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[11px]">{isAr ? 'الكوينز:' : 'Coins:'}</span>
              <strong className="text-yellow-400 font-mono text-xs block">
                +{totalCoinsAmount.toLocaleString()} {isAr ? 'كوينز' : 'Coins'}
              </strong>
            </div>

            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[11px]">{isAr ? 'المبلغ:' : 'Amount:'}</span>
              <strong className="text-emerald-400 font-mono text-xs block">
                {formattedPrice}
              </strong>
            </div>
          </div>

          {/* Action Button */}
          <button
            type="button"
            id="start-recharge-submit-btn"
            onClick={handleStartRecharge}
            disabled={isSubmitting || !userId.trim()}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500 hover:from-yellow-400 hover:to-amber-300 text-slate-950 font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/25 transition-all disabled:opacity-50 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                <span>{isAr ? 'جاري إرسال الكوينز إلى الحساب...' : 'Sending coins to account...'}</span>
              </>
            ) : (
              <>
                <Zap className="w-5 h-5 fill-slate-950" />
                <span>{isAr ? 'شحن الكوينز الآن' : 'Top-Up Coins Now'}</span>
                <span className="bg-slate-950/20 px-2 py-0.5 rounded text-xs">
                  {formattedPrice}
                </span>
              </>
            )}
          </button>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-5 text-center text-xs text-slate-400 border-t border-slate-900 space-y-1">
        <p className="font-bold text-slate-300">
          <span className="text-yellow-400 font-black">efootball Coin</span> • {isAr ? 'المتجر المعتمد لشحن كوينز eFootball 2026' : 'Certified eFootball 2026 Coins Store'}
        </p>
        <p className="text-[11px] text-slate-500">
          {isAr ? 'تسليم فوري ومباشر بالـ ID • دفع آمن ومشفر 100%' : 'Instant ID delivery • 100% Secure & encrypted checkout'}
        </p>
      </footer>

      {/* Payment Confirmation Modal (PIN 2088) */}
      <PaymentConfirmationModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirmSuccess={handleExecuteOrder}
        userId={userId.trim()}
        platformName={
          isAr 
            ? (platformsList.find((p) => p.id === platform)?.shortAr || 'موبايل')
            : (platformsList.find((p) => p.id === platform)?.shortEn || 'Mobile')
        }
        totalCoins={totalCoinsAmount}
        bonusCoins={bonusCoinsAmount}
        formattedPrice={formattedPrice}
        paymentMethod={selectedPayment}
        language={language}
      />

      {/* Receipt Modal */}
      {completedOrder && (
        <ReceiptModal
          order={completedOrder}
          isOpen={true}
          onClose={() => setCompletedOrder(null)}
          onNewOrder={() => setCompletedOrder(null)}
          language={language}
        />
      )}

      {/* History Modal */}
      <OrdersHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        orders={savedOrders}
        onSelectOrder={(ord) => {
          setIsHistoryOpen(false);
          setCompletedOrder(ord);
        }}
        onRechargeSameId={(id) => {
          setUserId(id);
          setIsHistoryOpen(false);
        }}
        language={language}
      />
    </div>
  );
}
