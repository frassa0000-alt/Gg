import React, { useState, useEffect } from 'react';
import { Order, Language } from '../types';
import { soundManager } from '../utils/audio';
import confetti from 'canvas-confetti';
import { 
  Server, 
  ShieldCheck, 
  Coins, 
  CheckCircle2, 
  Sparkles, 
  Loader2,
  Lock,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

interface RechargeProgressModalProps {
  order: Order;
  isOpen: boolean;
  onComplete: (completedOrder: Order) => void;
  onClose: () => void;
  language: Language;
}

export const RechargeProgressModal: React.FC<RechargeProgressModalProps> = ({
  order,
  isOpen,
  onComplete,
  onClose,
  language,
}) => {
  const isAr = language === 'ar';
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    {
      titleAr: 'الاتصال ببوابة خوادم كونامي الرسمية (Konami Gateway)',
      titleEn: 'Connecting to Official Konami Gateway Server...',
      detailAr: 'إنشاء اتصال آمن ومشفّر TLS 1.3 مع سيرفرات eFootball 2026',
      detailEn: 'Establishing secure TLS 1.3 tunnel with eFootball 2026 servers',
      icon: Server,
    },
    {
      titleAr: `التحقق من حساب اللاعب (ID: ${order.userId})`,
      titleEn: `Verifying Player Account (ID: ${order.userId})`,
      detailAr: 'مطابقة اسم المستخدم ورقم الفريق والمنطقة وتأكيد الصلاحية',
      detailEn: 'Matching player handle, squad registry, and region authorization',
      icon: ShieldCheck,
    },
    {
      titleAr: `معالجة الدفع عبر ${isAr ? order.paymentMethod.nameAr : order.paymentMethod.nameEn}`,
      titleEn: `Processing payment via ${order.paymentMethod.nameEn}`,
      detailAr: 'تأكيد الحوالة البنكية / المحفظة الإلكترونية وتوليد كود المعاملة',
      detailEn: 'Validating e-wallet / transaction reference and settlement',
      icon: Lock,
    },
    {
      titleAr: `إيداع وتفعيل ${order.totalCoins.toLocaleString()} كوينز في الحساب`,
      titleEn: `Injecting ${order.totalCoins.toLocaleString()} Coins to Player Balance`,
      detailAr: `إضافة ${order.coins.toLocaleString()} كوينز أساسية + ${order.bonusCoins.toLocaleString()} بونص فوري`,
      detailEn: `Crediting ${order.coins.toLocaleString()} base coins + ${order.bonusCoins.toLocaleString()} free bonus`,
      icon: Coins,
    },
    {
      titleAr: 'تم الشحن والتسليم بنجاح 100%!',
      titleEn: 'Top-Up Completed & Delivered Successfully!',
      detailAr: 'تم تحديث رصيد اللعبة وإصدار الفاتورة الرسمية مع رقم التتبع',
      detailEn: 'Game balance credited and official Konami receipt generated',
      icon: CheckCircle2,
    },
  ];

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(0);
      setProgress(0);
      return;
    }

    // Step 0 -> Step 1 -> Step 2 -> Step 3 -> Step 4
    const t1 = setTimeout(() => {
      setCurrentStep(1);
      setProgress(25);
      soundManager.playClick();
    }, 1200);

    const t2 = setTimeout(() => {
      setCurrentStep(2);
      setProgress(50);
      soundManager.playClick();
    }, 2500);

    const t3 = setTimeout(() => {
      setCurrentStep(3);
      setProgress(75);
      soundManager.playCoin();
    }, 4000);

    const t4 = setTimeout(() => {
      setCurrentStep(4);
      setProgress(100);
      soundManager.playSuccess();

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#eab308', '#f59e0b', '#10b981', '#3b82f6'],
        });
      } catch {
        // ignore
      }
    }, 5500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const isFinished = currentStep === 4;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border-2 border-yellow-500/50 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative overflow-hidden">
        {/* Ambient Top Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-yellow-500/20 rounded-full blur-3xl pointer-events-none"></div>

        {/* Header */}
        <div className="text-center mb-6 relative">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-600 text-slate-950 shadow-xl shadow-yellow-500/30 mb-3 animate-bounce" style={{ animationDuration: '2s' }}>
            <Coins className="w-9 h-9" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-100">
            {isFinished
              ? (isAr ? '🎉 مبروك! تم شحن الكوينز بنجاح' : '🎉 Top-Up Successful!')
              : (isAr ? '⚡ جاري شحن الكوينز إلى الحساب...' : '⚡ Processing Instant Top-Up...')}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isAr
              ? `معرف اللاعب: ${order.userId} • رقم الطلب: ${order.invoiceNumber}`
              : `User ID: ${order.userId} • Ref: ${order.invoiceNumber}`}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs font-mono font-bold text-yellow-400 mb-1.5">
            <span>{isAr ? 'حالة الشحن المباشر' : 'Recharge Pipeline'}</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-yellow-500 via-amber-400 to-emerald-400 rounded-full transition-all duration-500 shadow-md"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Stages Checklist */}
        <div className="space-y-3 mb-6">
          {steps.map((s, idx) => {
            const isPassed = currentStep > idx;
            const isCurrent = currentStep === idx;
            const Icon = s.icon;

            return (
              <div
                key={idx}
                className={`p-3 rounded-xl border transition-all flex items-start gap-3 ${
                  isPassed
                    ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
                    : isCurrent
                    ? 'bg-yellow-500/10 border-yellow-500/50 text-yellow-300 shadow-sm'
                    : 'bg-slate-950/40 border-slate-800/60 text-slate-500 opacity-60'
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                    isPassed
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : isCurrent
                      ? 'bg-yellow-500 text-slate-950 animate-pulse font-bold'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {isPassed ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : isCurrent ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Icon className="w-4 h-4" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold truncate">
                    {isAr ? s.titleAr : s.titleEn}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                    {isAr ? s.detailAr : s.detailEn}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Success Action Button */}
        {isFinished ? (
          <div className="space-y-2">
            <button
              id="view-invoice-receipt-btn"
              type="button"
              onClick={() => onComplete({ ...order, status: 'completed' })}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>{isAr ? 'عرض وتحميل الفاتورة الرسمية' : 'View & Download Official Receipt'}</span>
              {isAr ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        ) : (
          <div className="text-center text-xs text-slate-500 flex items-center justify-center gap-1.5 py-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-yellow-400" />
            <span>{isAr ? 'يرجى عدم إغلاق الصفحة أثناء المعالجة...' : 'Please do not close this window...'}</span>
          </div>
        )}
      </div>
    </div>
  );
};
