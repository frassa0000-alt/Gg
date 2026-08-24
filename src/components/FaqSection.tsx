import React, { useState } from 'react';
import { FAQ_LIST } from '../data/packages';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Language } from '../types';
import { soundManager } from '../utils/audio';

interface FaqSectionProps {
  language: Language;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ language }) => {
  const isAr = language === 'ar';
  const [openId, setOpenId] = useState<string | null>(FAQ_LIST[0].id);

  const toggle = (id: string) => {
    soundManager.playClick();
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-8 border-t border-slate-800/80">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-yellow-400 bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/20 mb-2">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>{isAr ? 'الأسئلة الشائعة والمعلومات' : 'Frequently Asked Questions'}</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-slate-100">
          {isAr ? 'كل ما تود معرفته عن شحن كوينز eFootball' : 'Everything You Need to Know'}
        </h3>
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {FAQ_LIST.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-2xl bg-slate-900/80 border border-slate-800 overflow-hidden transition-all"
            >
              <button
                type="button"
                onClick={() => toggle(item.id)}
                className="w-full p-4 sm:p-5 text-right rtl:text-right text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-100 hover:text-yellow-400 transition-colors"
              >
                <span>{isAr ? item.questionAr : item.questionEn}</span>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-yellow-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 animate-fadeIn">
                  {isAr ? item.answerAr : item.answerEn}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
