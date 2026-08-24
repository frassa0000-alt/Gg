import React from 'react';
import { CoinPackage, PaymentMethod, Currency, Platform, Region, PlayerProfile, Language } from '../types';
import { CURRENCY_RATES, BASE_PRICE_PER_COIN_USD } from '../data/packages';
import { soundManager } from '../utils/audio';
import { 
  Coins, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Gift, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  AlertCircle,
  Clock
} from 'lucide-react';

interface CheckoutSummaryCardProps {
  userId: string;
  platform: Platform;
  region: Region;
  playerProfile: PlayerProfile | null;
  selectedPackage: CoinPackage | null;
  customCoins: number;
  isCustomMode: boolean;
  selectedPayment: PaymentMethod;
  promoCode: string;
  appliedDiscount: number;
  currency: Currency;
  language: Language;
  onInitiateRecharge: () => void;
}

export const CheckoutSummaryCard: React.FC<CheckoutSummaryCardProps> = ({
  userId,
  platform,
  region,
  playerProfile,
  selectedPackage,
  customCoins,
  isCustomMode,
  selectedPayment,
  promoCode,
  appliedDiscount,
  currency,
  language,
  onInitiateRecharge,
}) => {
  const isAr = language === 'ar';
  const rateInfo = CURRENCY_RATES[currency];

  // Calculate coins & bonus
  let baseCoins = 0;
  let bonusCoins = 0;
  let rawPriceUSD = 0;

  if (isCustomMode) {
    baseCoins = customCoins;
    // Calculate custom bonus
    if (customCoins < 200) bonusCoins = Math.round(customCoins * 0.1);
    else if (customCoins < 600) bonusCoins = Math.round(customCoins * 0.15);
    else if (customCoins < 1500) bonusCoins = Math.round(customCoins * 0.22);
    else if (customCoins < 4000) bonusCoins = Math.round(customCoins * 0.3);
    else if (customCoins < 8000) bonusCoins = Math.round(customCoins * 0.35);
    else bonusCoins = Math.round(customCoins * 0.4);

    let volumeDiscount = 0;
    if (customCoins >= 10000) volumeDiscount = 0.22;
    else if (customCoins >= 5000) volumeDiscount = 0.18;
    else if (customCoins >= 2000) volumeDiscount = 0.12;
    else if (customCoins >= 1000) volumeDiscount = 0.08;

    const base = customCoins * BASE_PRICE_PER_COIN_USD;
    rawPriceUSD = Math.max(0.99, Number((base * (1 - volumeDiscount)).toFixed(2)));
  } else if (selectedPackage) {
    baseCoins = selectedPackage.coins;
    bonusCoins = selectedPackage.bonusCoins;
    rawPriceUSD = selectedPackage.priceUSD;
  }

  const totalCoins = baseCoins + bonusCoins;

  // Apply promo discount
  const discountAmountUSD = appliedDiscount > 0 ? (rawPriceUSD * appliedDiscount) / 100 : 0;
  const priceAfterDiscountUSD = rawPriceUSD - discountAmountUSD;

  // Payment fees
  const feeUSD = selectedPayment.feePercent > 0 ? (priceAfterDiscountUSD * selectedPayment.feePercent) / 100 : 0;
  const finalPriceUSD = priceAfterDiscountUSD + feeUSD;

  // Convert to target currency
  const formatPrice = (valUSD: number) => {
    const converted = valUSD * rateInfo.rate;
    const formatted = converted.toLocaleString(undefined, {
      minimumFractionDigits: converted < 10 ? 2 : 0,
      maximumFractionDigits: 2,
    });
    return `${formatted} ${isAr ? rateInfo.symbolAr : rateInfo.symbolEn}`;
  };

  const isFormValid = userId.trim().length >= 4 && totalCoins > 0;

  const handleCheckoutClick = () => {
    soundManager.playClick();
    if (!isFormValid) return;
    onInitiateRecharge();
  };

  return (
    <div id="checkout-summary-container" className="bg-slate-900/95 border-2 border-yellow-500/40 rounded-2xl p-5 sm:p-6 shadow-2xl relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-yellow-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-5 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-600 text-slate-950 flex items-center justify-center font-bold shadow-md shadow-yellow-500/20">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-100">
              {isAr ? 'ملخص عملية الشحن والفاتورة' : 'Order Summary & Invoice'}
            </h3>
            <span className="text-xs text-slate-400">
              {isAr ? 'مراجعة بيانات الشحن قبل الإرسال الفوري' : 'Review details before instant injection'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>{isAr ? 'تسليم فوري (1-2 دقيقة)' : 'Instant Delivery'}</span>
        </div>
      </div>

      {/* Summary Table List */}
      <div className="space-y-3 text-xs mb-6">
        {/* User Account Line */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80">
          <span className="text-slate-400">{isAr ? 'معرف الحساب (User ID):' : 'Account ID:'}</span>
          <div className="text-right rtl:text-right text-left">
            <span className="font-mono font-bold text-yellow-400 text-sm">
              {userId.trim() || (isAr ? '⚠️ لم يُدخل بعد' : 'Not entered')}
            </span>
            {playerProfile && (
              <div className="text-[11px] text-slate-400">
                {playerProfile.username} ({playerProfile.teamName})
              </div>
            )}
          </div>
        </div>

        {/* Platform & Region */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80">
          <span className="text-slate-400">{isAr ? 'المنصة والخادم:' : 'Platform & Region:'}</span>
          <span className="font-semibold text-slate-200 uppercase">
            {platform} • {region}
          </span>
        </div>

        {/* Coins Breakdown */}
        <div className="p-3 rounded-xl bg-slate-950 border border-yellow-500/20 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">{isAr ? 'الكوينز الأساسية:' : 'Base Coins:'}</span>
            <span className="font-mono font-bold text-slate-200">
              {baseCoins.toLocaleString()} {isAr ? 'كوين' : 'coins'}
            </span>
          </div>

          {bonusCoins > 0 && (
            <div className="flex items-center justify-between text-emerald-400">
              <span className="flex items-center gap-1">
                <Gift className="w-3.5 h-3.5" />
                <span>{isAr ? 'بونص كوينز مجاني:' : 'Free Bonus Coins:'}</span>
              </span>
              <span className="font-mono font-bold">
                +{bonusCoins.toLocaleString()} {isAr ? 'كوين' : 'coins'}
              </span>
            </div>
          )}

          <div className="border-t border-slate-800/80 pt-2 flex items-center justify-between font-bold text-yellow-400 text-sm">
            <span>{isAr ? 'إجمالي الكوينز المستلمة:' : 'Total Coins Received:'}</span>
            <span className="font-mono text-base flex items-center gap-1">
              <Coins className="w-4 h-4" />
              {totalCoins.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Payment Method */}
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80">
          <span className="text-slate-400">{isAr ? 'طريقة الدفع:' : 'Payment Method:'}</span>
          <span className="font-bold text-slate-200">
            {isAr ? selectedPayment.nameAr : selectedPayment.nameEn}
          </span>
        </div>

        {/* Promo Discount line if applied */}
        {appliedDiscount > 0 && (
          <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isAr ? `كود الخصم (${promoCode}):` : `Promo Discount (${promoCode}):`}</span>
            </span>
            <span className="font-mono font-bold">
              -{appliedDiscount}% (-{formatPrice(discountAmountUSD)})
            </span>
          </div>
        )}

        {/* Total Price Big Box */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-yellow-500/20 via-amber-500/15 to-yellow-500/20 border border-yellow-500/40 flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-300 font-bold">{isAr ? 'المبلغ الإجمالي للدفع:' : 'Total Amount to Pay:'}</div>
            <div className="text-[11px] text-slate-400">
              {isAr ? 'شامل الضرائب وبدون أي مصاريف إضافية' : 'All taxes included, no hidden fees'}
            </div>
          </div>

          <div className="text-right rtl:text-right text-left">
            <div className="text-2xl sm:text-3xl font-black text-yellow-400 font-mono tracking-tight">
              {formatPrice(finalPriceUSD)}
            </div>
            {currency !== 'USD' && (
              <div className="text-[11px] text-slate-400 font-mono">
                (~${finalPriceUSD.toFixed(2)} USD)
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Validation warning if incomplete */}
      {!isFormValid && (
        <div className="mb-4 p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 text-xs text-amber-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
          <span>
            {isAr
              ? 'يرجى التأكد من كتابة معرف اللاعب (User ID) بشكل صحيح في الخطوة 1 أعلاه لتفعيل زر الشحن'
              : 'Please enter your Player User ID in Step 1 to enable recharge'}
          </span>
        </div>
      )}

      {/* Main Checkout Button */}
      <button
        type="button"
        id="btn-confirm-recharge"
        onClick={handleCheckoutClick}
        disabled={!isFormValid}
        className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-500 hover:from-yellow-400 hover:to-amber-300 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-black text-base sm:text-lg shadow-xl shadow-yellow-500/25 flex items-center justify-center gap-3 transition-all hover:scale-[1.01] active:scale-[0.99]"
      >
        <Zap className="w-6 h-6 fill-slate-950 text-slate-950 animate-pulse" />
        <span>
          {isAr
            ? `⚡ اشحن ${totalCoins.toLocaleString()} كوينز الآن`
            : `⚡ Recharge ${totalCoins.toLocaleString()} Coins Now`}
        </span>
        {isAr ? <ArrowLeft className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
      </button>

      {/* Trust & Safe Badges Below Button */}
      <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-slate-400 text-center flex-wrap">
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          {isAr ? 'أمان 100% بدون حظر' : '100% Ban-Free'}
        </span>
        <span className="text-slate-700">•</span>
        <span className="flex items-center gap-1">
          <CheckCircle className="w-3.5 h-3.5 text-yellow-400" />
          {isAr ? 'شحن فوري بالآي دي' : 'ID Direct Gateway'}
        </span>
        <span className="text-slate-700">•</span>
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5 text-blue-400" />
          {isAr ? 'دعم فني على مدار الساعة' : '24/7 Support'}
        </span>
      </div>
    </div>
  );
};
