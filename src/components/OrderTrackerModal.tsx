import React, { useState } from 'react';
import { Order, Language } from '../types';
import { getSavedOrders } from '../utils/storage';
import { soundManager } from '../utils/audio';
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  Coins, 
  X, 
  Receipt, 
  AlertCircle,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

interface OrderTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectOrder: (order: Order) => void;
  language: Language;
}

export const OrderTrackerModal: React.FC<OrderTrackerModalProps> = ({
  isOpen,
  onClose,
  onSelectOrder,
  language,
}) => {
  const isAr = language === 'ar';
  const [searchTerm, setSearchTerm] = useState('');
  const [searched, setSearched] = useState(false);
  const [foundOrders, setFoundOrders] = useState<Order[]>([]);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playClick();
    const term = searchTerm.trim().toLowerCase();
    if (!term) return;

    const all = getSavedOrders();
    const matches = all.filter(
      (o) =>
        o.invoiceNumber.toLowerCase().includes(term) ||
        o.userId.toLowerCase().includes(term) ||
        (o.playerProfile && o.playerProfile.username.toLowerCase().includes(term))
    );

    setFoundOrders(matches);
    setSearched(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={() => {
            soundManager.playClick();
            onClose();
          }}
          className="absolute top-5 left-5 rtl:left-auto rtl:right-5 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-400">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">
              {isAr ? 'تتبع حالة شحن الكوينز' : 'Track Top-Up Status'}
            </h3>
            <p className="text-xs text-slate-400">
              {isAr ? 'ابحث برقم المعرف (User ID) أو رقم الفاتورة (Invoice ID)' : 'Search by Player User ID or Invoice Number'}
            </p>
          </div>
        </div>

        {/* Search Input Form */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-5">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isAr ? 'أدخل الآي دي أو كود الطلب (مثل EF-...)' : 'Enter User ID or Invoice Ref...'}
            className="flex-1 bg-slate-950 border border-slate-800 focus:border-yellow-500 rounded-xl py-2.5 px-3 text-xs font-mono text-yellow-400 placeholder:text-slate-600 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!searchTerm.trim()}
            className="bg-yellow-500 hover:bg-yellow-400 disabled:opacity-50 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl transition-colors"
          >
            {isAr ? 'تتبع' : 'Track'}
          </button>
        </form>

        {/* Search Results */}
        {searched && (
          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {foundOrders.length > 0 ? (
              foundOrders.map((order) => (
                <div
                  key={order.id}
                  onClick={() => {
                    soundManager.playClick();
                    onSelectOrder(order);
                  }}
                  className="p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-yellow-500/50 cursor-pointer transition-all flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="font-mono font-bold text-yellow-400">{order.invoiceNumber}</div>
                    <div className="text-slate-400 mt-0.5">
                      ID: {order.userId} • {order.timestamp}
                    </div>
                  </div>

                  <div className="text-right rtl:text-right text-left">
                    <div className="font-mono font-bold text-emerald-400 flex items-center gap-1">
                      <Coins className="w-3.5 h-3.5" />
                      {order.totalCoins.toLocaleString()}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 mt-0.5">
                      <CheckCircle2 className="w-3 h-3" />
                      {isAr ? 'مكتمل' : 'Completed'}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-center text-xs text-slate-400 space-y-1">
                <AlertCircle className="w-6 h-6 text-slate-500 mx-auto" />
                <p>{isAr ? 'لم يتم العثور على شحنات سابقة مطابقة لهذا البحث.' : 'No orders found matching this search.'}</p>
                <p className="text-[11px] text-slate-500">
                  {isAr ? 'تأكد من كتابة الآيدي أو رقم الفاتورة كما ظهر في إيصال الشحن.' : 'Make sure you entered the correct User ID or reference.'}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
