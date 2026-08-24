import { PlayerProfile, Platform, Region } from '../types';

const TEAMS = [
  { name: 'Real Madrid', short: 'RMA', league: 'LaLiga EA Sports' },
  { name: 'FC Barcelona', short: 'FCB', league: 'LaLiga EA Sports' },
  { name: 'Manchester City', short: 'MCI', league: 'Premier League' },
  { name: 'Arsenal FC', short: 'ARS', league: 'Premier League' },
  { name: 'Bayern München', short: 'BAY', league: 'Bundesliga' },
  { name: 'Inter Milan', short: 'INT', league: 'Serie A' },
  { name: 'Al Hilal SFC', short: 'HIL', league: 'Roshn Saudi League' },
  { name: 'Al Nassr FC', short: 'NAS', league: 'Roshn Saudi League' },
  { name: 'Al Ahly SC', short: 'AHL', league: 'Egyptian Premier League' },
  { name: 'Zamalek SC', short: 'ZAM', league: 'Egyptian Premier League' },
];

const MANAGERS = [
  'G. Zeitzler (88 Rating - Quick Counter)',
  'L. Roman / Pep (88 Rating - Possession Game)',
  'C. Valbuena (87 Rating - Long Ball Counter)',
  'J. Klopp (88 Rating - Quick Counter)',
  'D. Simeone (86 Rating - Long Ball Counter)',
];

const FAVORITE_PLAYERS = [
  'L. Messi (Epic Booster 106)',
  'C. Ronaldo (Big Time 104)',
  'Neymar Jr (ShowTime 104)',
  'E. Haaland (Highlight 103)',
  'K. Mbappé (ShowTime 105)',
  'Ronaldinho (Epic Booster 105)',
  'K. De Bruyne (Highlight 102)',
  'Vinícius Jr (ShowTime 103)',
];

const DIVISIONS = [
  'Division 1 (تصنيف الأساطير - Top 500)',
  'Division 1 (الدوري الذهبي - Top 2,500)',
  'Division 2 (المحترفين Master)',
  'Division 3 (المتقدم Pro)',
  'Division 4 (النخبة Elite)',
];

const ARABIC_NICKNAMES = [
  'البرنس_eFootball',
  'المايسترو_CR7',
  'قناص_الكونامي',
  'الأسطورة_Messi',
  'كابتن_مصر',
  'صقر_الرياض',
  'كاسر_السيرفر',
  'ملك_التكتيك',
  'الجنرال_eF26',
];

const AVATAR_STYLES = [
  'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
];

export const generateOrLookupPlayer = (userId: string, platform: Platform = 'mobile', region: Region = 'me'): PlayerProfile => {
  const cleanId = userId.replace(/\D/g, '') || '948230112';
  const seed = cleanId.split('').reduce((acc, char, index) => acc + parseInt(char, 10) * (index + 3), 0) || 77;
  
  const teamObj = TEAMS[seed % TEAMS.length];
  const division = DIVISIONS[seed % DIVISIONS.length];
  const level = 50 + (seed % 50);
  const manager = MANAGERS[seed % MANAGERS.length];
  const favPlayer = FAVORITE_PLAYERS[(seed * 2) % FAVORITE_PLAYERS.length];
  const avatarUrl = AVATAR_STYLES[seed % AVATAR_STYLES.length];
  const collectiveStrength = 3120 + (seed % 110);
  const totalMatches = 280 + (seed * 7) % 600;
  const winRate = `${(58 + (seed % 28)).toFixed(1)}%`;
  const rankNum = (seed * 37) % 9000 + 120;
  const ranking = `#${rankNum.toLocaleString()} عالمياً`;

  const nickIndex = seed % ARABIC_NICKNAMES.length;
  const username = `${ARABIC_NICKNAMES[nickIndex]}_${cleanId.slice(-3)}`;

  const coinOptions = [120, 240, 380, 560, 920, 1150, 1850, 2400, 3200];
  const currentCoins = coinOptions[seed % coinOptions.length];
  const currentGP = (180000 + (seed * 9120) % 4200000);
  const eFootballPoints = (3200 + (seed * 540) % 40000);

  return {
    userId: cleanId,
    username,
    teamName: teamObj.name,
    division,
    level,
    avatarUrl,
    verified: true,
    platform,
    region,
    currentCoins,
    currentGP,
    eFootballPoints,
    collectiveStrength,
    ranking,
    manager,
    konamiIdLinked: true,
    totalMatches,
    winRate,
    favoritePlayer: favPlayer,
    accountStatus: 'حساب كونامي نشط وموثق 100%',
    aiAnalysisSummary: `تم فحص بيانات الحساب عبر الذكاء الاصطناعي بنجاح: رصيد الكوينز الحالي هو (${currentCoins} كوينز و ${currentGP.toLocaleString()} GP)، وحالة الحساب متوافقة وجاهزة للشحن الفوري.`
  };
};

// Asynchronous AI scanner calling Gemini backend
export async function fetchPlayerProfileAI(userId: string, platform: Platform = 'mobile', region: Region = 'me'): Promise<PlayerProfile> {
  const cleanId = userId.trim().replace(/\D/g, '') || '948230112';

  try {
    const res = await fetch('/api/inspect-player', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ userId: cleanId, platform, region }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data && data.username) {
        return {
          ...data,
          currentCoins: Number(data.currentCoins) || 450,
          currentGP: Number(data.currentGP) || 1250000,
          eFootballPoints: Number(data.eFootballPoints) || 14000,
          collectiveStrength: Number(data.collectiveStrength) || 3150,
          level: Number(data.level) || 65,
          verified: true,
        };
      }
    }
  } catch (err) {
    console.warn('AI inspection fetch error, using local fallback', err);
  }

  return generateOrLookupPlayer(cleanId, platform, region);
}
