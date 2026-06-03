export interface ClothingItem {
  id: string;
  name: string;
  style: string;
  image: string;
}

export interface MakeupStyle {
  id: string;
  name: string;
  style: string;
  image: string;
  description: string;
}

export interface UserStats {
  tryOnCount: number;
  makeupCount: number;
  collectionCount: number;
}

export interface AdjustmentOption {
  id: string;
  name: string;
  image: string;
}

export interface AdjustmentColor {
  id: string;
  name: string;
  value: string;
}

export interface OutfitShare {
  id: string;
  userAvatar: string;
  userName: string;
  image: string;
  style: string;
  likes: number;
  liked: boolean;
  description: string;
  time: string;
}

export interface MakeupShare {
  id: string;
  userAvatar: string;
  userName: string;
  image: string;
  makeupStyle: string;
  likes: number;
  liked: boolean;
  description: string;
  time: string;
}

export interface TaskChallenge {
  id: string;
  title: string;
  description: string;
  reward: string;
  progress: number;
  total: number;
  iconType: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface AIAnalysis {
  celebrityName: string;
  celebrityAvatar: string;
  similarity: number;
  faceShape: string;
  skinTone: string;
  features: string[];
  recommendedStyles: string[];
}

export interface PresetMakeup {
  id: string;
  name: string;
  style: string;
  image: string;
  isAI: boolean;
}

export interface UserProfile {
  faceShape: string;
  skinTone: string;
  features: string[];
  height: number;
  weight: number;
  bodyType: string;
  photoUrl: string;
  lastUpdated: string;
}

export interface GuangheBalance {
  balance: number;
  totalEarned: number;
  totalSpent: number;
}

export interface GuangheTransaction {
  id: string;
  type: 'earn' | 'spend' | 'recharge';
  amount: number;
  description: string;
  time: string;
}

export interface RecommendProduct {
  id: string;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  source: string;
  buyUrl: string;
}
