export type Platform = 'mobile' | 'pc' | 'playstation' | 'xbox';

export type Region = 'me' | 'europe' | 'asia' | 'america' | 'global';

export type Currency = 'USD' | 'EGP' | 'SAR' | 'AED' | 'IQD' | 'EUR';

export type Language = 'ar' | 'en';

export interface CoinPackage {
  id: string;
  coins: number;
  bonusCoins: number;
  priceUSD: number;
  isPopular?: boolean;
  isBestValue?: boolean;
  badgeAr?: string;
  badgeEn?: string;
  bonusPercent: number;
}

export interface PaymentMethod {
  id: string;
  nameAr: string;
  nameEn: string;
  category: 'wallet' | 'bank' | 'quick' | 'card';
  icon: string;
  feePercent: number;
  instructionsAr: string;
  instructionsEn: string;
  accentColor: string;
  badgeAr?: string;
  badgeEn?: string;
  accountNumber?: string;
}

export interface PlayerProfile {
  userId: string;
  username: string;
  teamName: string;
  division: string;
  level: number;
  avatarUrl: string;
  verified: boolean;
  region: Region;
  platform: Platform;
  currentCoins: number;
  currentGP: number;
  eFootballPoints: number;
  collectiveStrength: number;
  ranking?: string;
  manager?: string;
  konamiIdLinked?: boolean;
  totalMatches?: number;
  winRate?: string;
  favoritePlayer?: string;
  accountStatus?: string;
  aiAnalysisSummary?: string;
}

export interface Order {
  id: string;
  invoiceNumber: string;
  userId: string;
  playerProfile?: PlayerProfile;
  platform: Platform;
  region: Region;
  coins: number;
  bonusCoins: number;
  totalCoins: number;
  price: number;
  originalPrice: number;
  discountApplied: number;
  currency: Currency;
  paymentMethod: PaymentMethod;
  status: 'completed' | 'processing' | 'pending';
  timestamp: string;
  promoCode?: string;
  transactionRef: string;
}

export interface LiveRechargeNotification {
  id: string;
  username: string;
  maskedId: string;
  coins: number;
  country: string;
  flag: string;
  paymentName: string;
  timeAgo: string;
}

export interface FAQItem {
  id: string;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  category: 'safety' | 'payment' | 'delivery' | 'id';
}

export interface ReviewItem {
  id: string;
  name: string;
  country: string;
  rating: number;
  date: string;
  commentAr: string;
  commentEn: string;
  coinsCharged: number;
  verified: boolean;
}
