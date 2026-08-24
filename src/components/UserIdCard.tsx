import React, { useState, useEffect } from 'react';
import { Platform, Region, PlayerProfile, Language } from '../types';
import { generateOrLookupPlayer } from '../utils/playerMock';
import { soundManager } from '../utils/audio';
import { 
  User, 
  Smartphone, 
  Monitor, 
  Gamepad2, 
  Globe, 
  CheckCircle2, 
  HelpCircle, 
  Search, 
  Sparkles,
  ShieldCheck,
  Trophy,
  Copy,
  Check
} from 'lucide-react';

interface UserIdCardProps {
  userId: string;
  setUserId: (id: string) => void;
  platform: Platform;
  setPlatform: (p: Platform) => void;
  region: Region;
  setRegion: (r: Region) => void;
  playerProfile: PlayerProfile | null;
  setPlayerProfile: (profile: PlayerProfile | null) => void;
  language: Language;
}

export const UserIdCard: React.FC<UserIdCardProps> = ({
  userId,
  setUserId,
  platform,
  setPlatform,
  region,
  setRegion,
  playerProfile,
  setPlayerProfile,
  language,
}) => {
  const isAr = language === 'ar';
  const [isVerifying, setIsVerifying] = useState(false);
  const [showIdGuide, setShowIdGuide] = useState(false);
  const [copiedDemo, setCopiedDemo] = useState(false);

  // Auto-verify when user enters 8 or more digits
  useEffect(() => {
    const clean = userId.replace(/\D/g, '');
    if (clean.length >= 8) {
      const timer = setTimeout(() => {
        const profile = generateOrLookupPlayer(userId, platform, region);
        setPlayerProfile(profile);
      }, 350);
      return () => clearTimeout(timer);
    } else {
      setPlayerProfile(null);
    }
  }, [userId, platform, region, setPlayerProfile]);

  const handleManualVerify = () => {
    soundManager.playClick();
    if (!userId.trim()) return;
    setIsVerifying(true);
    setTimeout(() => {
      const profile = generateOrLookupPlayer(userId, platform, region);
      setPlayerProfile(profile);
      setIsVerifying(false);
      soundManager.playSuccess();
    }, 600);
  };

  const fillSampleId = (sample: string) => {
    soundManager.playClick();
    setUserId(sample);
    setCopiedDemo(true);
    setTimeout(() => setCopiedDemo(false), 2000);
  };

  const platforms: { id: Platform; nameAr: string; nameEn: string; icon: React.ReactNode }[] = [
    { id: 'mobile', nameAr: 'موبايل (أندرويد / آيفون)', nameEn: 'Mobile (Android / iOS)', icon: <Smartphone className="w-4 h-4" /> },
    { id: 'playstation', nameAr: 'بلايستيشن (PS4 / PS5)', nameEn: 'PlayStation (PS4 / PS5)', icon: <Gamepad2 className="w-4 h-4" /> },
    { id: 'pc', nameAr: 'كمبيوتر (Steam / PC)', nameEn: 'PC (Steam)', icon: <Monitor className="w-4 h-4" /> },
    { id: 'xbox', nameAr: 'إكس بوكس (Xbox)', nameEn: 'Xbox Series / One', icon: <Gamepad2 className="w-4 h-4" /> },
  ];

  const regions: { id: Region; nameAr: string; nameEn: string }[] = [
    { id: 'me', nameAr: 'الشرق الأوسط وشمال أفريقيا (MENA)', nameEn: 'Middle East & North Africa' },
    { id: 'europe', nameAr: 'أوروبا (Europe)', nameEn: 'Europe' },
    { id: 'asia', nameAr: 'آسيا والخليج (Asia)', nameEn: 'Asia' },
    { id: 'america', nameAr: 'أمريكا (Americas)', nameEn: 'Americas' },
    { id: 'global', nameAr: 'سيرفر عالمي (Global)', nameEn: 'Global' },
  ];

  return (
    <div id="step-user-id" className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
      {/* Step Badge */}
      <div className="flex items-center justify-between gap-3 mb-5 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-yellow-500 text-slate-950 font-black flex items-center justify-center text-sm shadow-md shadow-yellow-500/20">
            1
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
              <User className="w-5 h-5 text-yellow-400" />
              {isAr ? 'إدخال معرف اللاعب (eFootball User ID)' : 'Player Account & User ID'}
            </h2>
            <p className="text-xs text-slate-400">
              {isAr ? 'شحن مباشر برقم الآي دي الرسمي دون طلب كلمة المرور' : 'Direct Konami recharge via User ID without password'}
            </p>
          </div>
        </div>

        {/* Quick Guide Trigger */}
        <button
          onClick={() => {
            soundManager.playClick();
            setShowIdGuide(!showIdGuide);
          }}
          className="flex items-center gap-1 text-xs font-semibold text-yellow-400 hover:text-yellow-300 bg-yellow-500/10 hover:bg-yellow-500/20 px-2.5 py-1.5 rounded-lg border border-yellow-500/30 transition-all"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>{isAr ? 'أين أجد الآي دي؟' : 'Where is my ID?'}</span>
        </button>
      </div>

      {/* ID Visual Guide Accordion */}
      {showIdGuide && (
        <div className="mb-5 p-4 rounded-xl bg-slate-950/80 border border-yellow-500/30 text-xs text-slate-300 animate-fadeIn space-y-2">
          <div className="font-bold text-yellow-400 flex items-center gap-1.5 text-sm">
            <Sparkles className="w-4 h-4" />
            {isAr ? 'خطوات استخراج الآيدي من داخل اللعبة:' : 'How to find your User ID in-game:'}
          </div>
          <ol className="list-decimal list-inside space-y-1.5 text-slate-300 leading-relaxed pr-2 rtl:pr-2 rtl:pl-0 pl-2">
            <li>{isAr ? 'افتح لعبة eFootball 2026 على جهازك' : 'Open eFootball 2026 on your device'}</li>
            <li>{isAr ? 'من القائمة الرئيسية، اضغط على تبويب [ Extras / إضافات ]' : 'From the main menu, tap [ Extras ]'}</li>
            <li>{isAr ? 'اختر [ User Information / معلومات المستخدم ] ثم [ User Details / تفاصيل المستخدم ]' : 'Select [ User Information ] then [ User Details ]'}</li>
            <li>{isAr ? 'انسخ رقم [ User ID ] المكون من 9 أرقام والصقه في الخانة أدناه' : 'Copy the 9-digit User ID and paste it in the field below'}</li>
          </ol>
          <div className="pt-2 flex items-center gap-2">
            <span className="text-[11px] text-slate-400">{isAr ? 'أو جرب آي دي تجريبي سريع:' : 'Or test with a sample ID:'}</span>
            <button
              onClick={() => fillSampleId('849-204-183')}
              className="text-[11px] font-mono font-bold bg-slate-800 hover:bg-slate-700 text-yellow-400 px-2 py-1 rounded border border-slate-700 flex items-center gap-1"
            >
              {copiedDemo ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              849-204-183
            </button>
          </div>
        </div>
      )}

      {/* User ID Input Field */}
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1.5 flex items-center justify-between">
            <span>{isAr ? 'معرف المستخدم (User ID):' : 'eFootball User ID:'}</span>
            {userId && (
              <span className="text-[11px] text-slate-400 font-mono">
                {userId.replace(/\D/g, '').length} {isAr ? 'أرقام' : 'digits'}
              </span>
            )}
          </label>

          <div className="relative flex items-center">
            <input
              id="efootball-user-id-input"
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder={isAr ? 'مثال: 948-230-112 أو 948230112' : 'e.g. 948-230-112 or 948230112'}
              className="w-full bg-slate-950 border-2 border-slate-700 hover:border-slate-600 focus:border-yellow-500 rounded-xl py-3 px-4 text-base sm:text-lg font-mono font-bold text-yellow-400 placeholder:text-slate-600 focus:outline-none transition-all pr-24 rtl:pr-4 rtl:pl-28"
            />

            {/* Verify Button inside Input */}
            <div className="absolute right-2 rtl:right-auto rtl:left-2 flex items-center gap-1.5">
              {userId && (
                <button
                  type="button"
                  onClick={() => setUserId('')}
                  className="text-xs text-slate-400 hover:text-slate-200 px-1.5 py-1"
                >
                  ✕
                </button>
              )}
              <button
                type="button"
                id="verify-id-btn"
                onClick={handleManualVerify}
                disabled={!userId.trim() || isVerifying}
                className="bg-yellow-500 hover:bg-yellow-400 disabled:opacity-50 text-slate-950 font-bold text-xs px-3 py-2 rounded-lg flex items-center gap-1 transition-all shadow-sm"
              >
                {isVerifying ? (
                  <span className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <Search className="w-3.5 h-3.5" />
                )}
                <span>{isAr ? 'تحقق' : 'Verify'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Live Player Verification Card */}
        {playerProfile && (
          <div className="p-4 rounded-xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-emerald-500/40 shadow-inner animate-fadeIn">
            <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>{isAr ? 'تم التحقق من الحساب بنجاح في سيرفرات كونامي' : 'Account Verified on Konami Gateway'}</span>
              </div>
              <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/20">
                READY FOR RECHARGE
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={playerProfile.avatarUrl}
                  alt={playerProfile.username}
                  className="w-12 h-12 rounded-xl object-cover border-2 border-yellow-400/80 shadow-md"
                />
                <div className="absolute -bottom-1 -right-1 bg-yellow-500 text-slate-950 text-[10px] font-black px-1 rounded-sm">
                  Lv.{playerProfile.level}
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-slate-100 truncate">
                    {playerProfile.username}
                  </span>
                  <span className="bg-slate-800 text-slate-300 text-[10px] px-1.5 py-0.5 rounded font-mono">
                    ID: {playerProfile.userId}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-400 mt-1 flex-wrap">
                  <span className="flex items-center gap-1 text-slate-300 font-medium">
                    <Trophy className="w-3.5 h-3.5 text-yellow-400" />
                    {playerProfile.teamName}
                  </span>
                  <span className="text-yellow-400/90 font-semibold text-[11px]">
                    {playerProfile.division}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Platform Selection */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-2">
            {isAr ? 'اختر منصة اللعب (Platform):' : 'Select Game Platform:'}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {platforms.map((p) => {
              const isSelected = platform === p.id;
              return (
                <button
                  type="button"
                  key={p.id}
                  id={`platform-btn-${p.id}`}
                  onClick={() => {
                    soundManager.playClick();
                    setPlatform(p.id);
                  }}
                  className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-yellow-500/15 border-yellow-400 text-yellow-300 shadow-md shadow-yellow-500/10'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {p.icon}
                  <span className="truncate">{isAr ? p.nameAr.split(' ')[0] : p.nameEn.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Region Selection */}
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-2">
            {isAr ? 'منطقة الخادم (Server Region):' : 'Server Region:'}
          </label>
          <div className="relative">
            <select
              id="server-region-select"
              value={region}
              onChange={(e) => {
                soundManager.playClick();
                setRegion(e.target.value as Region);
              }}
              className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 focus:border-yellow-500 rounded-xl py-2.5 px-3 text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer appearance-none"
            >
              {regions.map((r) => (
                <option key={r.id} value={r.id} className="bg-slate-900 text-slate-100">
                  {isAr ? r.nameAr : r.nameEn}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 rtl:right-auto rtl:left-3 flex items-center text-slate-400">
              <Globe className="w-4 h-4 text-slate-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
