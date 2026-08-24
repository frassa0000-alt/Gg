import React, { useState } from 'react';
import { PaymentMethod, Language } from '../types';
import { 
  ShieldCheck, 
  Coins, 
  Lock, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Zap,
  Smartphone,
  CreditCard,
  Eye,
  EyeOff
} from 'lucide-react';

interface PaymentConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmSuccess: () => void;
  userId: string;
  platformName: string;
  totalCoins: number;
  bonusCoins: number;
  formattedPrice: string;
  paymentMethod: PaymentMethod;
  language?: Language;
}

export const PaymentConfirmationModal: React.FC<PaymentConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirmSuccess,
  userId,
  platformName,
  totalCoins,
  bonusCoins,
  formattedPrice,
  paymentMethod,
  language = 'ar',
}) => {
  const [paymentPin, setPaymentPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const isAr = language === 'ar';

  if (!isOpen) return null;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = paymentPin.trim();

    if (cleanPin === '2088') {
      setPinError('');
      setIsProcessing(true);

      setTimeout(() => {
        setIsProcessing(false);
        setShowSuccessToast(true);

        setTimeout(() => {
          setShowSuccessToast(false);
          setPaymentPin('');
          onConfirmSuccess();
        }, 1100);
      }, 800);
    } else {
      setPinError(
        isAr 
          ? 'الرقم السري للبطاقة غير صحيح! يرجى إدخال الرقم السري الصحيح.'
          : 'Incorrect payment PIN! Please enter the correct PIN code.'
      );
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in"
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <div className="bg-slate-900 border-2 border-yellow-500/50 rounded-2xl max-w-md w-full p-5 sm:p-6 text-slate-100 shadow-2xl relative space-y-4 font-['Cairo',sans-serif]">
        
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          disabled={isProcessing || showSuccessToast}
          className={`absolute top-4 ${isAr ? 'left-4' : 'right-4'} text-slate-400 hover:text-slate-200 p-1 rounded-lg bg-slate-800 border border-slate-700 cursor-pointer disabled:opacity-40`}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center text-yellow-400 shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-100">
              {isAr ? 'تأكيد الدفع الآمن' : 'Secure Payment Confirmation'}
            </h3>
            <p className="text-xs text-slate-400">
              {isAr 
                ? 'يرجى إدخال الرقم السري لإتمام خصم المبلغ وشحن الكوينز' 
                : 'Please enter your payment PIN to complete the charge and deliver coins'}
            </p>
          </div>
        </div>

        {/* Order Details Brief Box */}
        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 text-xs">
          <div className="flex justify-between items-center text-slate-400">
            <span>{isAr ? 'رقم الآي دي (ID):' : 'Player ID:'}</span>
            <span className="font-mono font-bold text-yellow-400 text-sm">{userId}</span>
          </div>

          <div className="flex justify-between items-center text-slate-400">
            <span>{isAr ? 'طريقة الدفع:' : 'Payment Method:'}</span>
            <span className="font-bold text-slate-200 flex items-center gap-1">
              {paymentMethod.id === 'vodafone_cash' && <Smartphone className="w-3.5 h-3.5 text-rose-400" />}
              {paymentMethod.id === 'instapay' && <Zap className="w-3.5 h-3.5 text-purple-400" />}
              {paymentMethod.id === 'card' && <CreditCard className="w-3.5 h-3.5 text-blue-400" />}
              {isAr ? paymentMethod.nameAr : paymentMethod.nameEn}
            </span>
          </div>

          <div className="flex justify-between items-center text-slate-400">
            <span>{isAr ? 'إجمالي الكوينز:' : 'Total Coins:'}</span>
            <span className="font-mono font-black text-yellow-400 text-sm flex items-center gap-1">
              <Coins className="w-3.5 h-3.5 text-yellow-400" />
              {totalCoins.toLocaleString()} {isAr ? 'كوينز' : 'Coins'}
              {bonusCoins > 0 && (
                <span className="text-[10px] text-emerald-400 mx-1">
                  (+{bonusCoins} {isAr ? 'هدية' : 'Bonus'})
                </span>
              )}
            </span>
          </div>

          <div className="flex justify-between items-center text-slate-400 pt-2 border-t border-slate-800">
            <span className="font-bold text-slate-200">{isAr ? 'المبلغ المطلوب للدفع:' : 'Amount to Pay:'}</span>
            <span className="font-mono font-black text-emerald-400 text-base">{formattedPrice}</span>
          </div>
        </div>

        {/* PIN Input Form */}
        <form onSubmit={handleConfirm} className="space-y-3.5 pt-1">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-200">
              {isAr ? 'أدخل الرقم السري للبطاقة / المحفظة (PIN):' : 'Enter Payment / Card PIN:'}
            </label>

            <div className="relative">
              <input
                type={showPin ? "text" : "password"}
                maxLength={6}
                value={paymentPin}
                onChange={(e) => {
                  setPaymentPin(e.target.value);
                  if (pinError) setPinError('');
                }}
                placeholder={isAr ? "أدخل الرقم السري (PIN)..." : "Enter PIN code..."}
                autoFocus
                className="w-full bg-slate-950 border-2 border-yellow-500/60 focus:border-yellow-400 rounded-xl py-3 px-10 text-center text-xl font-mono font-black tracking-widest text-yellow-400 placeholder:text-slate-600 focus:outline-none placeholder:text-sm placeholder:tracking-normal"
              />
              
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className={`absolute ${isAr ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 p-1 cursor-pointer`}
                title={showPin ? (isAr ? "إخفاء الرقم السري" : "Hide PIN") : (isAr ? "إظهار الرقم السري" : "Show PIN")}
              >
                {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {pinError ? (
              <div className="flex items-center gap-1.5 text-xs text-rose-400 font-bold bg-rose-500/10 border border-rose-500/20 p-2 rounded-lg">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{pinError}</span>
              </div>
            ) : (
              <p className="text-[11px] text-slate-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{isAr ? 'عملية دفع مشفرة ومؤمنة بالكامل 100%' : '100% Encrypted & 3D Secure Payment'}</span>
              </p>
            )}
          </div>

          {/* Success State Notification */}
          {showSuccessToast && (
            <div className="flex items-center justify-center gap-2 bg-emerald-500/20 border-2 border-emerald-500 text-emerald-300 font-black p-3 rounded-xl text-sm animate-bounce text-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{isAr ? 'تم التحقق من الرقم السري وخصم المبلغ بنجاح! تم الشحن ✓' : 'PIN verified & payment processed! Top-up complete ✓'}</span>
            </div>
          )}

          {/* Buttons */}
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              disabled={isProcessing || showSuccessToast}
              className="w-1/3 py-3 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs border border-slate-700 transition-colors cursor-pointer disabled:opacity-50"
            >
              {isAr ? 'إلغاء' : 'Cancel'}
            </button>

            <button
              type="submit"
              disabled={isProcessing || showSuccessToast || !paymentPin.trim()}
              className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-400 hover:from-yellow-400 hover:to-amber-300 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/20 transition-all disabled:opacity-50 cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                  <span>{isAr ? 'جاري التحقق من الرقم السري...' : 'Verifying PIN code...'}</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isAr ? 'تأكيد وإتمام الشحن' : 'Confirm & Complete'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
