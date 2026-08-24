import React from 'react';
import { ShieldCheck, Zap, Lock, Headset, Sparkles, Trophy } from 'lucide-react';
import { Language } from '../types';

interface TrustBadgesProps {
  language: Language;
}

export const TrustBadges: React.FC<TrustBadgesProps> = ({ language }) => {
  const isAr = language === 'ar';

  const badges = [
    {
      icon: ShieldCheck,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 border-emerald-500/20',
      titleAr: '100% أمان بدون حظر (Ban-Free)',
      titleEn: '100% Ban-Free & Safe',
      descAr: 'شحن رسمي عبر سيرفرات كونامي فقط بالآيدي دون طلب باسورد أو تسجيل دخول',
      descEn: 'Authorized Konami gateway with User ID only. No login password required.',
    },
    {
      icon: Zap,
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/10 border-yellow-500/20',
      titleAr: 'تسليم فوري وآلي (Instant Delivery)',
      titleEn: 'Instant Automated Delivery',
      descAr: 'الكوينز والبونص تنزل تلقائياً في حسابك خلال أقل من دقيقتين فور الدفع',
      descEn: 'Coins & bonus arrive automatically within 2 minutes of payment.',
    },
    {
      icon: Trophy,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10 border-amber-500/20',
      titleAr: 'أفضل أسعار وأعلى بونص كوينز',
      titleEn: 'Best Value & Highest Bonus',
      descAr: 'عروض حصرية وبونص إضافي يصل حتى 40% على جميع باقات eFootball 2026',
      descEn: 'Exclusive offers with bonus up to +40% on all official coin bundles.',
    },
    {
      icon: Headset,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20',
      titleAr: 'دعم فني مباشر 24/7',
      titleEn: '24/7 Live Support',
      descAr: 'فريق دعم فني متواجد على مدار الساعة عبر واتساب وتليجرام لمساعدتك فوراً',
      descEn: 'Round-the-clock dedicated customer assistance via WhatsApp & Chat.',
    },
  ];

  return (
    <section className="py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {badges.map((badge, idx) => {
          const Icon = badge.icon;
          return (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all text-right rtl:text-right text-left space-y-2"
            >
              <div className={`w-10 h-10 rounded-xl ${badge.bg} border flex items-center justify-center ${badge.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-slate-100">
                {isAr ? badge.titleAr : badge.titleEn}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {isAr ? badge.descAr : badge.descEn}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
