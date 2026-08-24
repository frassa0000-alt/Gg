import React, { useState } from 'react';
import { Order, Language } from '../types';
import { CURRENCY_RATES } from '../data/packages';
import { 
  CheckCircle2, 
  Printer, 
  Copy, 
  Check, 
  ShieldCheck, 
  QrCode, 
  RotateCcw,
  Coins,
  Smartphone,
  Zap,
  Building2,
  X,
  FileCheck2
} from 'lucide-react';
import efootballLogo from '../assets/images/efootball_badge_icon_1787595272027.jpg';

interface ReceiptModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onNewOrder: () => void;
  language: Language;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  order,
  isOpen,
  onClose,
  onNewOrder,
  language,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !order) return null;

  const isAr = language === 'ar';
  const rateInfo = CURRENCY_RATES[order.currency] || CURRENCY_RATES.EGP;

  const formatPrice = (valUSD: number) => {
    const converted = valUSD * rateInfo.rate;
    const formatted = converted.toLocaleString(isAr ? 'ar-EG' : 'en-US', {
      minimumFractionDigits: converted < 10 ? 2 : 0,
      maximumFractionDigits: 2,
    });
    return `${formatted} ${isAr ? rateInfo.symbolAr : rateInfo.symbolEn}`;
  };

  const handleCopyInvoiceNumber = () => {
    navigator.clipboard.writeText(order.invoiceNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const platformLabels: Record<string, { ar: string; en: string }> = {
    mobile: { ar: 'موبايل (Android / iOS)', en: 'Mobile (Android / iOS)' },
    playstation: { ar: 'بلايستيشن (PlayStation 4 / 5)', en: 'PlayStation (PS4 / PS5)' },
    pc: { ar: 'كمبيوتر (PC / Steam)', en: 'PC (Steam / Windows)' },
    xbox: { ar: 'إكس بوكس (Xbox Series / One)', en: 'Xbox (Series / One)' }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto font-['Cairo',sans-serif]"
      dir={isAr ? 'rtl' : 'ltr'}
    >
      {/* Container simulating official paper invoice with dedicated print ID */}
      <div 
        id="printable-invoice" 
        className="relative max-w-lg w-full bg-white text-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 my-auto animate-fade-in print:rounded-none print:shadow-none print:border-none"
      >
        
        {/* Top Official Banner */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b-4 border-yellow-500 print:bg-slate-900 print:text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-yellow-400/50 flex items-center justify-center shrink-0 bg-slate-950">
              <img src={efootballLogo} alt="eFootball" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <div className="text-[10px] sm:text-xs uppercase tracking-widest text-yellow-400 font-bold">
                efootball Coin • Official Store
              </div>
              <h2 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-emerald-400" />
                {isAr ? 'فاتورة إلكترونية معتمدة' : 'Official Electronic Receipt'}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 no-print">
            <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs px-2.5 py-1 rounded-full font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isAr ? 'مدفوع ومكتمل' : 'Paid & Completed'}
            </span>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Invoice Body Content */}
        <div className="p-5 sm:p-6 space-y-4 sm:space-y-5">
          
          {/* Invoice Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs">
            <div>
              <span className="text-slate-500 block text-[11px]">{isAr ? 'رقم الفاتورة:' : 'Invoice No:'}</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="font-mono font-bold text-slate-900 text-sm tracking-wider">
                  {order.invoiceNumber}
                </span>
                <button
                  type="button"
                  onClick={handleCopyInvoiceNumber}
                  className="text-slate-500 hover:text-slate-900 p-1 rounded transition-colors no-print cursor-pointer"
                  title={isAr ? "نسخ رقم الفاتورة" : "Copy Invoice Number"}
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 font-bold" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div>
              <span className="text-slate-500 block text-[11px]">{isAr ? 'تاريخ ووقت الشحن:' : 'Date & Time:'}</span>
              <span className="font-semibold text-slate-800 mt-0.5 block font-mono">
                {order.timestamp}
              </span>
            </div>

            <div>
              <span className="text-slate-500 block text-[11px]">{isAr ? 'رقم المعاملة (Ref):' : 'Transaction Ref:'}</span>
              <span className="font-mono font-bold text-slate-700 mt-0.5 block">
                {order.transactionRef || `TXN-${order.id.slice(-6)}`}
              </span>
            </div>
          </div>

          {/* Player & Account Information Section */}
          <div className="border border-slate-200 rounded-xl p-4 space-y-3 bg-white">
            <h4 className="text-xs font-black uppercase text-slate-500 tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-2">
              <Building2 className="w-4 h-4 text-slate-600" />
              {isAr ? 'بيانات الحساب واللاعب' : 'Account & Player Details'}
            </h4>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-500 block text-[11px]">{isAr ? 'معرف اللاعب (User ID):' : 'Player ID (User ID):'}</span>
                <span className="font-mono font-black text-slate-900 text-base tracking-wider text-yellow-600 block">
                  {order.userId}
                </span>
              </div>

              <div>
                <span className="text-slate-500 block text-[11px]">{isAr ? 'المنصة المشحون لها:' : 'Gaming Platform:'}</span>
                <span className="font-bold text-slate-800 block">
                  {platformLabels[order.platform]?.[isAr ? 'ar' : 'en'] || order.platform}
                </span>
              </div>

              <div>
                <span className="text-slate-500 block text-[11px]">{isAr ? 'طريقة الدفع:' : 'Payment Method:'}</span>
                <span className="font-bold text-slate-800 flex items-center gap-1.5 mt-0.5">
                  {order.paymentMethod.id === 'vodafone_cash' && <Smartphone className="w-3.5 h-3.5 text-rose-600" />}
                  {order.paymentMethod.id === 'instapay' && <Zap className="w-3.5 h-3.5 text-purple-600" />}
                  {isAr ? order.paymentMethod.nameAr : order.paymentMethod.nameEn}
                </span>
              </div>

              <div>
                <span className="text-slate-500 block text-[11px]">{isAr ? 'حالة التسليم في اللعبة:' : 'Delivery Status:'}</span>
                <span className="font-bold text-emerald-600 flex items-center gap-1 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {isAr ? 'تم الشحن والتسليم بنجاح' : 'Delivered & Credited'}
                </span>
              </div>
            </div>
          </div>

          {/* Charged Items Table */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-xs">
              <thead className="bg-slate-100 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className={`py-2.5 px-4 ${isAr ? 'text-right' : 'text-left'}`}>
                    {isAr ? 'البند المشحون' : 'Item Description'}
                  </th>
                  <th className="py-2.5 px-3 text-center">
                    {isAr ? 'الكمية' : 'Quantity'}
                  </th>
                  <th className={`py-2.5 px-4 ${isAr ? 'text-left' : 'text-right'}`}>
                    {isAr ? 'المبلغ' : 'Amount'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className={`py-3 px-4 ${isAr ? 'text-right' : 'text-left'}`}>
                    <span className="font-bold text-slate-900 block">
                      {isAr ? 'كوينز eFootball 2026 الرسمية' : 'Official eFootball 2026 Coins'}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {isAr ? `شحن فوري مباشر لحساب الآي دي ${order.userId}` : `Instant direct top-up to ID ${order.userId}`}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center font-mono font-bold text-slate-800">
                    {order.coins.toLocaleString()}
                  </td>
                  <td className={`py-3 px-4 ${isAr ? 'text-left' : 'text-right'} font-mono font-bold text-slate-900`}>
                    {formatPrice(order.originalPrice || order.price)}
                  </td>
                </tr>

                {order.bonusCoins > 0 && (
                  <tr className="bg-emerald-50/50">
                    <td className={`py-2.5 px-4 ${isAr ? 'text-right' : 'text-left'}`}>
                      <span className="font-bold text-emerald-800">
                        {isAr ? '+ بونص كوينز مجاني (هدية الشحن)' : '+ Free Bonus Coins (Promotion)'}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center font-mono font-bold text-emerald-700">
                      +{order.bonusCoins.toLocaleString()}
                    </td>
                    <td className={`py-2.5 px-4 ${isAr ? 'text-left' : 'text-right'} font-bold text-emerald-700`}>
                      {isAr ? 'مجاناً (0.00)' : 'FREE (0.00)'}
                    </td>
                  </tr>
                )}

                {order.discountApplied > 0 && (
                  <tr className="bg-amber-50/50 text-amber-900">
                    <td className={`py-2 px-4 ${isAr ? 'text-right' : 'text-left'}`} colSpan={2}>
                      {isAr ? `خصم كود العرض (${order.discountApplied}%)` : `Promo Discount Code (${order.discountApplied}%)`}
                    </td>
                    <td className={`py-2 px-4 ${isAr ? 'text-left' : 'text-right'} font-mono font-bold text-amber-700`}>
                      -{order.discountApplied}%
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Total Highlight Footer */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <div>
                <span className="text-xs text-yellow-400 block font-bold">
                  {isAr ? 'إجمالي الكوينز المضافة للحساب:' : 'Total Coins Credited:'}
                </span>
                <span className="text-xl font-black font-mono text-yellow-400 flex items-center gap-1.5 mt-0.5">
                  <Coins className="w-5 h-5 text-yellow-400" />
                  {order.totalCoins.toLocaleString()} {isAr ? 'كوينز' : 'Coins'}
                </span>
              </div>

              <div className={isAr ? 'text-left' : 'text-right'}>
                <span className="text-xs text-slate-400 block font-bold">
                  {isAr ? 'المبلغ الإجمالي المدفوع:' : 'Total Paid Amount:'}
                </span>
                <span className="text-xl font-black font-mono text-emerald-400 mt-0.5 block">
                  {formatPrice(order.price)}
                </span>
              </div>
            </div>
          </div>

          {/* Security & Official Verification Seal */}
          <div className="flex items-center justify-between border-t border-dashed border-slate-300 pt-3 text-[11px] text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <strong className="text-slate-800 block">
                  {isAr ? 'معاملة موثقة ومحمية بنسبة 100%' : '100% Verified & Secured Transaction'}
                </strong>
                <span>
                  {isAr ? 'سيرفر efootball Coin الرسمي • معتمد لشحن حسابات eFootball' : 'Official efootball Coin Server • Certified for eFootball accounts'}
                </span>
              </div>
            </div>

            <div className="w-10 h-10 border border-slate-300 rounded-lg p-1 flex items-center justify-center bg-slate-50 shrink-0">
              <QrCode className="w-full h-full text-slate-800" />
            </div>
          </div>

          {/* Action Buttons (Print & New Recharge) */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-2 no-print">
            <button
              type="button"
              id="print-invoice-btn"
              onClick={handlePrint}
              className="w-full sm:w-1/2 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer border border-slate-700"
            >
              <Printer className="w-4 h-4 text-yellow-400" />
              <span>{isAr ? '🖨️ طباعة الفاتورة (أو حفظ PDF)' : '🖨️ Print Receipt (or Save PDF)'}</span>
            </button>

            <button
              type="button"
              id="recharge-another-btn"
              onClick={() => {
                onNewOrder();
                onClose();
              }}
              className="w-full sm:w-1/2 py-3 px-4 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{isAr ? 'شحن حساب آخر' : 'Top-Up Another Account'}</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
