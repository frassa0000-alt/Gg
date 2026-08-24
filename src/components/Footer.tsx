import React from 'react';
import { Coins, ShieldCheck, Heart, MessageCircle, Send, Globe } from 'lucide-react';
import { Language } from '../types';

interface FooterProps {
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  const isAr = language === 'ar';

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-12 pb-8 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center text-slate-950 font-black">
                <Coins className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-lg text-slate-100">
                eFootball<span className="text-yellow-400">Coins</span> Pro
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              {isAr
                ? 'المنصة الرائدة لشحن كوينز eFootball 2026 الرسمية عبر الآي دي ID لجميع المنصات (موبايل، بلايستيشن، إكس بوكس، كمبيوتر) بدفع فوري وبونص مجاني وأمان تام 100%.'
                : 'The leading platform for official eFootball 2026 Coins recharge via User ID across Mobile, PlayStation, Xbox, and PC with instant automated delivery.'}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 font-semibold hover:bg-emerald-900/60 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{isAr ? 'دعم واتساب الفوري' : 'WhatsApp Support'}</span>
              </a>
              <a
                href="https://t.me/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-950/60 border border-sky-500/30 text-sky-300 font-semibold hover:bg-sky-900/60 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isAr ? 'قناة تليجرام للعروض' : 'Telegram Channel'}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2.5">
            <h5 className="font-bold text-slate-200">{isAr ? 'روابط سريعة' : 'Quick Links'}</h5>
            <ul className="space-y-1.5 text-slate-400">
              <li>
                <a href="#step-user-id" className="hover:text-yellow-400 transition-colors">
                  {isAr ? 'شحن بالآي دي' : 'Recharge by ID'}
                </a>
              </li>
              <li>
                <a href="#step-coins-selection" className="hover:text-yellow-400 transition-colors">
                  {isAr ? 'تحديد كمية الكوينز' : 'Custom Coins Slider'}
                </a>
              </li>
              <li>
                <a href="#step-payment-method" className="hover:text-yellow-400 transition-colors">
                  {isAr ? 'طرق الدفع المتوفرة' : 'Payment Methods'}
                </a>
              </li>
            </ul>
          </div>

          {/* Security Notice */}
          <div className="space-y-2.5">
            <h5 className="font-bold text-slate-200">{isAr ? 'ضمان الأمان والخصوصية' : 'Security & Trust'}</h5>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              {isAr
                ? 'نحن لا نطلب أبداً كلمة المرور أو أي بيانات سرية لحسابك. الشحن يتم حصرياً عبر المعرف العام الرسمي ID.'
                : 'We never ask for passwords or private credentials. Recharge is done exclusively via public game User ID.'}
            </p>
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>{isAr ? 'تشفير 256-bit SSL' : '256-bit SSL Encrypted'}</span>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 text-center sm:text-right rtl:sm:text-right sm:text-left">
          <div>
            © {new Date().getFullYear()} eFootball Coins Pro. {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </div>
          <div className="text-[10px] text-slate-600 max-w-md">
            {isAr
              ? 'eFootball™ هي علامة تجارية مسجلة لشركة Konami Digital Entertainment. هذا الموقع هو منصة وساطة شحن مستقلة.'
              : 'eFootball™ is a registered trademark of Konami Digital Entertainment. This is an independent recharge hub.'}
          </div>
        </div>
      </div>
    </footer>
  );
};
