import React from 'react';
import { Order, Language } from '../types';
import { CURRENCY_RATES } from '../data/packages';
import { soundManager } from '../utils/audio';
import { 
  History, 
  X, 
  Coins, 
  CheckCircle2, 
  Clock, 
  Receipt, 
  RotateCcw,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

interface OrdersHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  onSelectOrder: (order: Order) => void;
  onRechargeSameId: (userId: string) => void;
  language: Language;
}

export const OrdersHistoryModal: React.FC<OrdersHistoryModalProps> = ({
  isOpen,
  onClose,
  orders,
  onSelectOrder,
  onRechargeSameId,
  language,
}) => {
  const isAr = language === 'ar';

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-lg w-full shadow-2xl relative max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-100">
                {isAr ? 'سجل العمليات والشحنات السابقة' : 'Order History'}
              </h3>
              <p className="text-xs text-slate-400">
                {isAr ? `إجمالي الشحنات المحفوظة: ${orders.length}` : `Saved top-ups: ${orders.length}`}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              soundManager.playClick();
              onClose();
            }}
            className="text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Orders List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3 pr-1">
          {orders.length > 0 ? (
            orders.map((order) => {
              const rateInfo = CURRENCY_RATES[order.currency];
              const converted = order.price * rateInfo.rate;
              const formattedPrice = `${converted.toLocaleString(undefined, { maximumFractionDigits: 2 })} ${isAr ? rateInfo.symbolAr : rateInfo.symbolEn}`;

              return (
                <div
                  key={order.id}
                  className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-slate-700 transition-all text-xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-yellow-400">
                      {order.invoiceNumber}
                    </span>
                    <span className="text-[11px] text-slate-400">{order.timestamp}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-slate-200 font-semibold flex items-center gap-1.5">
                        <span>ID: {order.userId}</span>
                        {order.playerProfile && (
                          <span className="text-slate-400 font-normal">
                            ({order.playerProfile.username})
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 uppercase mt-0.5">
                        {order.platform} • {order.paymentMethod.nameAr}
                      </div>
                    </div>

                    <div className="text-right rtl:text-right text-left">
                      <div className="font-mono font-bold text-emerald-400 flex items-center gap-1 text-sm">
                        <Coins className="w-4 h-4" />
                        {order.totalCoins.toLocaleString()}
                      </div>
                      <div className="text-slate-400 font-mono text-[11px]">{formattedPrice}</div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-900 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        onSelectOrder(order);
                      }}
                      className="text-xs text-yellow-400 hover:text-yellow-300 font-semibold flex items-center gap-1"
                    >
                      <Receipt className="w-3.5 h-3.5" />
                      <span>{isAr ? 'عرض الفاتورة' : 'View Receipt'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playClick();
                        onRechargeSameId(order.userId);
                        onClose();
                      }}
                      className="text-xs bg-slate-900 hover:bg-slate-800 text-slate-200 px-2.5 py-1 rounded-lg border border-slate-800 flex items-center gap-1 font-semibold"
                    >
                      <RotateCcw className="w-3 h-3 text-yellow-400" />
                      <span>{isAr ? 'إعادة شحن هذا الآيدي' : 'Recharge this ID'}</span>
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 text-xs text-slate-500 space-y-2">
              <History className="w-8 h-8 text-slate-600 mx-auto" />
              <p>{isAr ? 'لا توجد شحنات مسجلة بعد في هذا المتصفح.' : 'No previous top-ups recorded yet.'}</p>
              <p className="text-[11px]">
                {isAr ? 'ستظهر شحناتك وإيصالاتك هنا فور إتمام أول عملية شحن كوينز.' : 'Your receipts will appear here after your first top-up.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
