import React, { useState } from 'react';
import { PaymentMethod, Currency, Language } from '../types';
import { PAYMENT_METHODS, VALID_PROMO_CODES, CURRENCY_RATES } from '../data/packages';
import { soundManager } from '../utils/audio';
import { 
  CreditCard, 
  Smartphone, 
  Zap, 
  ShieldCheck, 
  Tag, 
  CheckCircle2, 
  Receipt, 
  Globe, 
  AlertCircle, 
  Sparkles,
  Info
} from 'lucide-react';

interface PaymentCardProps {
  selectedPayment: PaymentMethod;
  setSelectedPayment: (p: PaymentMethod) => void;
  promoCode: string;
  setPromoCode: (code: string) => void;
  appliedDiscount: number;
  setAppliedDiscount: (discount: number) => void;
  currency: Currency;
  language: Language;
}

export const PaymentCard: React.FC<PaymentCardProps> = ({
  selectedPayment,
  setSelectedPayment,
  promoCode,
  setPromoCode,
  appliedDiscount,
  setAppliedDiscount,
  currency,
  language,
}) => {
  const isAr = language === 'ar';
  const [inputCode, setInputCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone':
        return <Smartphone className="w-5 h-5" />;
      case 'Zap':
        return <Zap className="w-5 h-5" />;
      case 'CreditCard':
        return <CreditCard className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'Receipt':
        return <Receipt className="w-5 h-5" />;
      case 'Globe':
        return <Globe className="w-5 h-5" />;
      default:
        return <CreditCard className="w-5 h-5" />;
    }
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playClick();
    const clean = inputCode.trim().toUpperCase();
    if (!clean) return;

    if (VALID_PROMO_CODES[clean]) {
      const info = VALID_PROMO_CODES[clean];
      setPromoCode(clean);
      setAppliedDiscount(info.discountPercent);
      setPromoSuccess(
        isAr
          ? `✅ تم تطبيق الكود بنجاح! حصلت على ${info.discountPercent}% خصم (${info.descriptionAr})`
          : `✅ Promo code applied! ${info.discountPercent}% discount activated.`
      );
      setPromoError('');
      soundManager.playSuccess();
    } else {
      setPromoError(isAr ? 'عذراً، هذا الكود غير صالح أو منتهي الصلاحية' : 'Invalid or expired promo code');
      setPromoSuccess('');
    }
  };

  const handleRemoveCoupon = () => {
    soundManager.playClick();
    setPromoCode('');
    setAppliedDiscount(0);
    setInputCode('');
    setPromoSuccess('');
    setPromoError('');
  };

  return (
    <div id="step-payment-method" className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
      {/* Step Header */}
      <div className="flex items-center justify-between gap-3 mb-5 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-yellow-500 text-slate-950 font-black flex items-center justify-center text-sm shadow-md shadow-yellow-500/20">
            3
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-yellow-400" />
              {isAr ? 'اختيار طريقة الدفع الفوري' : 'Select Payment Method'}
            </h2>
            <p className="text-xs text-slate-400">
              {isAr ? 'جميع المعاملات مشفرة وآمنة وتلقائية 100%' : 'All transactions are encrypted, secure, and instant'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
          <ShieldCheck className="w-4 h-4" />
          <span className="hidden sm:inline">{isAr ? 'دفع آمن 100%' : '100% Secure'}</span>
        </div>
      </div>

      {/* Payment Methods Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {PAYMENT_METHODS.map((method) => {
          const isSelected = selectedPayment.id === method.id;
          return (
            <button
              type="button"
              key={method.id}
              id={`payment-option-${method.id}`}
              onClick={() => {
                soundManager.playClick();
                setSelectedPayment(method);
              }}
              className={`p-4 rounded-xl border text-right rtl:text-right text-left transition-all relative overflow-hidden flex items-start gap-3.5 ${
                isSelected
                  ? 'bg-slate-950 border-yellow-400 shadow-md shadow-yellow-500/10 ring-1 ring-yellow-400'
                  : 'bg-slate-950/50 border-slate-800 hover:border-slate-700 hover:bg-slate-950/80'
              }`}
            >
              {/* Method Icon with Colored Gradient */}
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${method.accentColor} flex items-center justify-center text-white shrink-0 shadow-md`}
              >
                {getIcon(method.icon)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-sm text-slate-100 truncate">
                    {isAr ? method.nameAr : method.nameEn}
                  </span>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0" />
                  )}
                </div>

                <div className="text-[11px] text-slate-400 mt-1 leading-snug line-clamp-2">
                  {isAr ? method.instructionsAr : method.instructionsEn}
                </div>

                {/* Badge Tag */}
                {method.badgeAr && (
                  <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-yellow-300 bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
                    {isAr ? method.badgeAr : method.badgeEn}
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Payment Instructions Box */}
      <div className="mb-6 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-start gap-3">
        <Info className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold text-slate-100">
            {isAr ? `تعليمات الدفع عبر ${selectedPayment.nameAr}:` : `Payment Instructions for ${selectedPayment.nameEn}:`}
          </div>
          <p className="text-slate-400 leading-relaxed">
            {isAr ? selectedPayment.instructionsAr : selectedPayment.instructionsEn}
          </p>
          {selectedPayment.accountNumber && (
            <div className="pt-1 flex items-center gap-2">
              <span className="text-slate-400">{isAr ? 'رقم التحويل المعتمد:' : 'Transfer Account/Address:'}</span>
              <span className="font-mono font-bold text-yellow-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
                {selectedPayment.accountNumber}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Promo Code / Coupon Section */}
      <div className="border-t border-slate-800 pt-5">
        <label className="block text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5">
          <Tag className="w-4 h-4 text-yellow-400" />
          <span>{isAr ? 'هل لديك كود خصم أو قسيمة هدية؟' : 'Have a Promo / Coupon Code?'}</span>
        </label>

        {promoCode ? (
          <div className="p-3 bg-emerald-950/40 border border-emerald-500/40 rounded-xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-emerald-300 font-bold">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>
                {isAr
                  ? `كود الخصم مفعّل: [ ${promoCode} ] - خصم ${appliedDiscount}%`
                  : `Active Promo: [ ${promoCode} ] - ${appliedDiscount}% OFF`}
              </span>
            </div>
            <button
              type="button"
              onClick={handleRemoveCoupon}
              className="text-xs text-red-400 hover:text-red-300 underline font-semibold"
            >
              {isAr ? 'إلغاء الكود' : 'Remove'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleApplyCoupon} className="flex gap-2">
            <input
              id="promo-code-input"
              type="text"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              placeholder={isAr ? 'أدخل الكود هنا (جرب EFOOT26)' : 'Enter promo code (e.g. EFOOT26)'}
              className="flex-1 bg-slate-950 border border-slate-800 focus:border-yellow-500 rounded-xl py-2.5 px-3 text-xs font-mono font-bold uppercase text-yellow-400 placeholder:text-slate-600 focus:outline-none"
            />
            <button
              type="submit"
              id="apply-coupon-btn"
              disabled={!inputCode.trim()}
              className="bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-yellow-400 font-bold text-xs px-4 py-2.5 rounded-xl border border-slate-700 transition-colors"
            >
              {isAr ? 'تطبيق الخصم' : 'Apply Code'}
            </button>
          </form>
        )}

        {promoError && (
          <div className="mt-2 text-xs text-red-400 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{promoError}</span>
          </div>
        )}

        {promoSuccess && (
          <div className="mt-2 text-xs text-emerald-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{promoSuccess}</span>
          </div>
        )}
      </div>
    </div>
  );
};
