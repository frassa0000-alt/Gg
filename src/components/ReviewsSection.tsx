import React from 'react';
import { MOCK_REVIEWS } from '../data/packages';
import { Star, CheckCircle2, MessageSquareQuote, Coins } from 'lucide-react';
import { Language } from '../types';

interface ReviewsSectionProps {
  language: Language;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ language }) => {
  const isAr = language === 'ar';

  return (
    <section className="py-8 border-t border-slate-800/80">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-400 bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/20 mb-2">
          <MessageSquareQuote className="w-3.5 h-3.5" />
          <span>{isAr ? 'تقييمات اللاعبين المعتمدة' : 'Verified Player Reviews'}</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-slate-100">
          {isAr ? 'تجارب وآراء مجتمع لاعبي eFootball' : 'What Our Gamers Say'}
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          {isAr ? 'أكثر من 150,000 عملية شحن ناجحة وتقييم 4.9/5 نجوم' : 'Over 150k successful top-ups with 4.9/5 average rating'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
        {MOCK_REVIEWS.map((r) => (
          <div
            key={r.id}
            className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3 text-right rtl:text-right text-left relative overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-black text-sm text-yellow-400">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="font-extrabold text-sm text-slate-100 flex items-center gap-1.5">
                    <span>{r.name}</span>
                    <span className="text-xs text-slate-500 font-normal">({r.country})</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{isAr ? 'شاحن موثق' : 'Verified Buyer'}</span>
                  </div>
                </div>
              </div>

              {/* Rating stars */}
              <div className="flex items-center gap-0.5 text-amber-400">
                {[...Array(r.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              "{isAr ? r.commentAr : r.commentEn}"
            </p>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1 font-mono text-yellow-400 font-bold">
                <Coins className="w-3.5 h-3.5" />
                {r.coinsCharged.toLocaleString()} {isAr ? 'كوينز' : 'Coins'}
              </span>
              <span>{r.date}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
