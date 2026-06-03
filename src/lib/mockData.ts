import { ClothingItem, MakeupStyle, AdjustmentOption, AdjustmentColor, OutfitShare, MakeupShare, TaskChallenge, AIAnalysis, PresetMakeup, UserProfile, GuangheBalance, GuangheTransaction, RecommendProduct } from '../types';

export const CLOTHING_ITEMS: ClothingItem[] = [
  { id: '1', name: '复古碎花裙', style: '法式复古', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/2780413021be478bae317df459a86cae.jpg#desc=Vintage%20Floral%20Dress' },
  { id: '2', name: '潮流宽腿裤', style: '街头时尚', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/a481510340ef440bb37ace5be3a84a14.jpg#desc=Trendy%20Wide%20Leg%20Pants' },
  { id: '3', name: '极简白西装', style: '职场通勤', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/cbdf0b5ed76a43c3b6a10371f48c9bdf.jpg#desc=Minimalist%20White%20Suit' },
  { id: '4', name: '甜美泡泡袖', style: '少女感', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/985d5b4d25d145cdb43fe82bb02c7329.jpg#desc=Sweet%20Puff%20Sleeve' },
  { id: '5', name: '运动风夹克', style: '休闲运动', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/e76ebea6f8ac48a3b910ca641e425ae8.jpg#desc=Sporty%20Jacket' },
  { id: '6', name: '机能风马甲', style: '赛博朋克', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/757a4ac28fc44cf6a50f1f8e49b66c46.jpg#desc=Techwear%20Vest' },
  { id: '7', name: '轻奢缎面裙', style: '晚宴风格', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/730bdbdd814e47d78cf7e3c24bc1c9a0.jpg#desc=Luxury%20Satin%20Dress' },
  { id: '8', name: '日系工装裤', style: '日系简约', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/66c31f02bc68481cb6784753e12bb8ff.jpg#desc=Japanese%20Work%20Pants' },
];

export const MAKEUP_STYLES: MakeupStyle[] = [
  { id: '1', name: '元气少女妆', style: '甜美', description: '清新通透，适合日常约会', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/218510bb004b4d3089b8abd82bc64ab1.jpg#desc=Fresh%20Girl%20Makeup' },
  { id: '2', name: '高级感厌世妆', style: '酷飒', description: '深邃眼妆，凸显个性气质', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/a6a4d7e18b0144b39a590d53c37978dd.jpg#desc=Cool%20Edgy%20Makeup' },
  { id: '3', name: '韩系水光妆', style: '韩系', description: '皮肤透亮，自然好气色', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/c90c7423891c4d79af1b4bfa1951aa57.jpg#desc=Korean%20Dewy%20Makeup' },
  { id: '4', name: '复古港风妆', style: '怀旧', description: '红唇浓眉，致敬经典时代', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/40539689b9144ab09a6244af8561376a.jpg#desc=Retro%20Hong%20Kong%20Style' },
  { id: '5', name: '欧美大牌妆', style: '霸气', description: '立体轮廓，气场全开', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/7f33d3dfb5094df790b1687d6200498a.jpg#desc=Western%20Glam%20Makeup' },
  { id: '6', name: '纯欲风心机妆', style: '温柔', description: '似有若无，楚楚动人', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/ae881e2b7e954e6abd8d582f4efac4b2.jpg#desc=Soft%20Aesthetic%20Makeup' },
];

export const TOP_STYLES: AdjustmentOption[] = [
  { id: 't1', name: 'T恤', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/1f2ccf9239c24523ab35256709ee6498.jpg#desc=T-Shirt' },
  { id: 't2', name: '衬衫', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/3f197682a78648abab00fe286f41ac37.jpg#desc=Shirt' },
  { id: 't3', name: '卫衣', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/61fc64c991e54264b36fca0b408d21b7.jpg#desc=Hoodie' },
  { id: 't4', name: '西装外套', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/dc580eb35ec347c69a25514fdbb4a96f.jpg#desc=Blazer' },
  { id: 't5', name: '针织开衫', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/99c598f5133747b1a67c9451b2dc3d56.jpg#desc=Cardigan' },
  { id: 't6', name: '马甲', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/13bf6fe494834805bc8b761d0c714989.jpg#desc=Vest' },
];

export const TOP_COLORS: AdjustmentColor[] = [
  { id: 'c1', name: '黑色', value: '#000000' },
  { id: 'c2', name: '白色', value: '#FFFFFF' },
  { id: 'c3', name: '红色', value: '#FF0000' },
  { id: 'c4', name: '蓝色', value: '#0000FF' },
  { id: 'c5', name: '粉色', value: '#FFC0CB' },
  { id: 'c6', name: '灰色', value: '#808080' },
];

export const PANTS_STYLES: AdjustmentOption[] = [
  { id: 'p1', name: '牛仔裤', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/32e81a92841b4029a398bbc2573534bf.jpg#desc=Jeans' },
  { id: 'p2', name: '休闲裤', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/63ea591aaddf44ff8948157e3d43ce2f.jpg#desc=Chinos' },
  { id: 'p3', name: '短裤', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/e3215d6a2c1c402189a77f0b9fe2dcfa.jpg#desc=Shorts' },
  { id: 'p4', name: '阔腿裤', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/8cdb8091e5d84048974ac127652c047a.jpg#desc=WideLeg' },
  { id: 'p5', name: '西裤', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/e07e5b16acf94efc95a08ef0d2d9e1c2.jpg#desc=Trousers' },
  { id: 'p6', name: '工装裤', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/2dd33d30b6e44621a98bcedcf8b9ac59.jpg#desc=Cargo' },
];

export const PANTS_COLORS: AdjustmentColor[] = [
  { id: 'pc1', name: '黑色', value: '#000000' },
  { id: 'pc2', name: '白色', value: '#FFFFFF' },
  { id: 'pc3', name: '蓝色', value: '#00008B' },
  { id: 'pc4', name: '卡其', value: '#F0E68C' },
  { id: 'pc5', name: '灰色', value: '#808080' },
  { id: 'pc6', name: '米色', value: '#F5F5DC' },
];

export const SHOE_STYLES: AdjustmentOption[] = [
  { id: 's1', name: '运动鞋', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/cd78310491034349b21e7472518f1847.jpg#desc=Sneakers' },
  { id: 's2', name: '帆布鞋', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/cb7d4d9ac9c741d7b5fc3bd1da7aa440.jpg#desc=Canvas' },
  { id: 's3', name: '高跟鞋', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/9bf7e0ad0263403aa64d5aeada46a9f4.jpg#desc=Heels' },
  { id: 's4', name: '靴子', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/3a5a5968891d43d79d2f2ae6015137be.jpg#desc=Boots' },
  { id: 's5', name: '凉鞋', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/a200257f72f24baab5ba4be0cc704475.jpg#desc=Sandals' },
  { id: 's6', name: '乐福鞋', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/ecb614ed75374bd6ac5a18c7b557200e.jpg#desc=Loafers' },
];

export const SHOE_COLORS: AdjustmentColor[] = [
  { id: 'sc1', name: '白色', value: '#FFFFFF' },
  { id: 'sc2', name: '黑色', value: '#000000' },
  { id: 'sc3', name: '红色', value: '#FF0000' },
  { id: 'sc4', name: '蓝色', value: '#0000FF' },
  { id: 'sc5', name: '棕色', value: '#8B4513' },
  { id: 'sc6', name: '粉色', value: '#FFC0CB' },
];

export const OUTFIT_SHARES: OutfitShare[] = [
  { id: 'o1', userAvatar: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/f17d85dddad24998940e00eda599c3d4.jpg#desc=User%20Avatar', userName: '时尚达人Nina', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/2780413021be478bae317df459a86cae.jpg#desc=Outfit%201', style: '法式复古', likes: 234, liked: false, description: '今天的碎花裙太爱了，春天的感觉~', time: '2小时前' },
  { id: 'o2', userAvatar: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/f17d85dddad24998940e00eda599c3d4.jpg#desc=User%20Avatar', userName: '穿搭小能手', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/cbdf0b5ed76a43c3b6a10371f48c9bdf.jpg#desc=Outfit%202', style: '职场通勤', likes: 189, liked: true, description: '极简白西装永远不过时，气场一米八', time: '5小时前' },
  { id: 'o3', userAvatar: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/f17d85dddad24998940e00eda599c3d4.jpg#desc=User%20Avatar', userName: '甜酷女孩', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/a481510340ef440bb37ace5be3a84a14.jpg#desc=Outfit%203', style: '街头时尚', likes: 312, liked: false, description: '宽腿裤配运动鞋，舒适又有型', time: '8小时前' },
  { id: 'o4', userAvatar: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/f17d85dddad24998940e00eda599c3d4.jpg#desc=User%20Avatar', userName: '赛博少女', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/757a4ac28fc44cf6a50f1f8e49b66c46.jpg#desc=Outfit%204', style: '赛博朋克', likes: 156, liked: false, description: '机能风马甲 yyds，未来感十足', time: '12小时前' },
];

export const MAKEUP_SHARES: MakeupShare[] = [
  { id: 'm1', userAvatar: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/f17d85dddad24998940e00eda599c3d4.jpg#desc=User%20Avatar', userName: '美妆博主Lina', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/218510bb004b4d3089b8abd82bc64ab1.jpg#desc=Makeup%201', makeupStyle: '甜美', likes: 456, liked: true, description: '元气少女妆，约会必备！快来试试', time: '3小时前' },
  { id: 'm2', userAvatar: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/f17d85dddad24998940e00eda599c3d4.jpg#desc=User%20Avatar', userName: '酷飒小野猫', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/a6a4d7e18b0144b39a590d53c37978dd.jpg#desc=Makeup%202', makeupStyle: '酷飒', likes: 345, liked: false, description: '高级感厌世妆，做全场最酷的 girl', time: '6小时前' },
  { id: 'm3', userAvatar: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/f17d85dddad24998940e00eda599c3d4.jpg#desc=User%20Avatar', userName: '水光肌代言人', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/c90c7423891c4d79af1b4bfa1951aa57.jpg#desc=Makeup%203', makeupStyle: '韩系', likes: 278, liked: false, description: '韩系水光妆，皮肤透亮到发光', time: '9小时前' },
  { id: 'm4', userAvatar: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/f17d85dddad24998940e00eda599c3d4.jpg#desc=User%20Avatar', userName: '复古美人', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/40539689b9144ab09a6244af8561376a.jpg#desc=Makeup%204', makeupStyle: '怀旧', likes: 521, liked: true, description: '港风妆真的太有味道了，经典永不过时', time: '1天前' },
];

export const TASK_CHALLENGES: TaskChallenge[] = [
  { id: 't1', title: '每日试装', description: '今天完成一次服装搭配试穿', reward: '+30 光合豆', progress: 0, total: 1, iconType: 'Shirt', difficulty: 'easy' },
  { id: 't2', title: '妆容打卡', description: '使用试妆功能打造一套妆容', reward: '+30 光合豆', progress: 1, total: 1, iconType: 'Sparkles', difficulty: 'easy' },
  { id: 't3', title: '风格探索者', description: '尝试 3 种不同风格的搭配', reward: '+50 光合豆', progress: 1, total: 3, iconType: 'Compass', difficulty: 'medium' },
  { id: 't4', title: '分享达人', description: '分享你的穿搭或妆造到社区', reward: '+40 光合豆', progress: 0, total: 1, iconType: 'Share2', difficulty: 'easy' },
  { id: 't5', title: '收藏鉴赏家', description: '收藏 5 款你喜欢的搭配或妆容', reward: '+50 光合豆', progress: 2, total: 5, iconType: 'Heart', difficulty: 'medium' },
  { id: 't6', title: '时尚先锋', description: '连续 7 天参与妆容调整与搭配', reward: '+100 光合豆', progress: 3, total: 7, iconType: 'Trophy', difficulty: 'hard' },
];

export const AI_ANALYSIS: AIAnalysis = {
  celebrityName: '刘亦菲',
  celebrityAvatar: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/f17d85dddad24998940e00eda599c3d4.jpg#desc=Celebrity%20Avatar',
  similarity: 80,
  faceShape: '鹅蛋脸',
  skinTone: '暖白皮',
  features: ['高鼻梁', '杏仁眼', '樱桃小嘴', '柳叶眉'],
  recommendedStyles: ['法式复古风', '韩系水光妆', '简约通勤风', '甜美少女风'],
};

export const PRESET_MAKEUPS: PresetMakeup[] = [
  { id: 'pm1', name: 'AI 推荐', style: '智能匹配', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/218510bb004b4d3089b8abd82bc64ab1.jpg#desc=AI%20Recommended', isAI: true },
  { id: 'pm2', name: '自然裸妆', style: '日常', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/c90c7423891c4d79af1b4bfa1951aa57.jpg#desc=Natural%20Makeup', isAI: false },
  { id: 'pm3', name: '甜美约会', style: '甜美', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/218510bb004b4d3089b8abd82bc64ab1.jpg#desc=Sweet%20Date', isAI: false },
  { id: 'pm4', name: '酷飒气场', style: '酷飒', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/a6a4d7e18b0144b39a590d53c37978dd.jpg#desc=Cool%20Edgy', isAI: false },
  { id: 'pm5', name: '复古港风', style: '怀旧', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/40539689b9144ab09a6244af8561376a.jpg#desc=Retro%20HK', isAI: false },
  { id: 'pm6', name: '纯欲心机', style: '温柔', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/ae881e2b7e954e6abd8d582f4efac4b2.jpg#desc=Soft%20Aesthetic', isAI: false },
];

export const USER_PROFILE: UserProfile = {
  faceShape: '鹅蛋脸',
  skinTone: '暖白皮',
  features: ['高鼻梁', '杏仁眼', '樱桃小嘴', '柳叶眉'],
  height: 165,
  weight: 50,
  bodyType: '标准身材',
  photoUrl: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/f17d85dddad24998940e00eda599c3d4.jpg#desc=User%20Photo',
  lastUpdated: '2天前',
};

export const GUANGHE_BALANCE: GuangheBalance = {
  balance: 2580,
  totalEarned: 3200,
  totalSpent: 620,
};

export const GUANGHE_TRANSACTIONS: GuangheTransaction[] = [
  { id: 'g1', type: 'earn', amount: 30, description: '完成每日试装任务', time: '今天 10:30' },
  { id: 'g2', type: 'earn', amount: 50, description: '风格探索者奖励', time: '昨天 16:20' },
  { id: 'g3', type: 'spend', amount: 100, description: '解锁高级滤镜', time: '昨天 14:00' },
  { id: 'g4', type: 'earn', amount: 30, description: '完成妆容打卡', time: '前天 09:15' },
  { id: 'g5', type: 'spend', amount: 200, description: '购买专属服装模板', time: '3天前' },
  { id: 'g6', type: 'recharge', amount: 500, description: '充值 500 光合豆', time: '5天前' },
];

export const CLOTHING_PRODUCTS: RecommendProduct[] = [
  { id: 'cp1', name: '法式碎花连衣裙', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/2780413021be478bae317df459a86cae.jpg#desc=Dress', price: 299, originalPrice: 599, source: '淘宝', buyUrl: '#' },
  { id: 'cp2', name: '高腰阔腿裤', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/a481510340ef440bb37ace5be3a84a14.jpg#desc=Pants', price: 189, source: '京东', buyUrl: '#' },
  { id: 'cp3', name: '通勤白西装外套', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/cbdf0b5ed76a43c3b6a10371f48c9bdf.jpg#desc=Blazer', price: 459, originalPrice: 899, source: '唯品会', buyUrl: '#' },
  { id: 'cp4', name: '泡泡袖衬衫', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/985d5b4d25d145cdb43fe82bb02c7329.jpg#desc=Blouse', price: 159, source: '拼多多', buyUrl: '#' },
  { id: 'cp5', name: '缎面吊带裙', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/730bdbdd814e47d78cf7e3c24bc1c9a0.jpg#desc=SlipDress', price: 358, originalPrice: 699, source: '淘宝', buyUrl: '#' },
  { id: 'cp6', name: '机能风马甲背心', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/757a4ac28fc44cf6a50f1f8e49b66c46.jpg#desc=Vest', price: 239, source: '得物', buyUrl: '#' },
  { id: 'cp7', name: '日系工装阔腿裤', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/66c31f02bc68481cb6784753e12bb8ff.jpg#desc=WorkPants', price: 199, originalPrice: 399, source: '京东', buyUrl: '#' },
  { id: 'cp8', name: '运动风夹克外套', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/e76ebea6f8ac48a3b910ca641e425ae8.jpg#desc=Jacket', price: 329, source: '得物', buyUrl: '#' },
];

export const MAKEUP_PRODUCTS: RecommendProduct[] = [
  { id: 'mp1', name: '元气少女唇釉', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/218510bb004b4d3089b8abd82bc64ab1.jpg#desc=LipGloss', price: 89, originalPrice: 159, source: '淘宝', buyUrl: '#' },
  { id: 'mp2', name: '深邃眼影盘', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/a6a4d7e18b0144b39a590d53c37978dd.jpg#desc=EyeShadow', price: 168, source: '京东', buyUrl: '#' },
  { id: 'mp3', name: '水光气垫粉底', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/c90c7423891c4d79af1b4bfa1951aa57.jpg#desc=Cushion', price: 219, originalPrice: 389, source: '唯品会', buyUrl: '#' },
  { id: 'mp4', name: '复古正红口红', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/40539689b9144ab09a6244af8561376a.jpg#desc=LipStick', price: 129, source: '淘宝', buyUrl: '#' },
  { id: 'mp5', name: '高光修容盘', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/7f33d3dfb5094df790b1687d6200498a.jpg#desc=Contour', price: 258, originalPrice: 459, source: '京东', buyUrl: '#' },
  { id: 'mp6', name: '纯欲裸色腮红', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/ae881e2b7e954e6abd8d582f4efac4b2.jpg#desc=Blush', price: 79, source: '拼多多', buyUrl: '#' },
  { id: 'mp7', name: '定妆散粉蜜粉饼', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/218510bb004b4d3089b8abd82bc64ab1.jpg#desc=Powder', price: 145, originalPrice: 269, source: '得物', buyUrl: '#' },
  { id: 'mp8', name: '持久眉笔防水', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-02/c90c7423891c4d79af1b4bfa1951aa57.jpg#desc=Eyebrow', price: 49, source: '淘宝', buyUrl: '#' },
];

export interface AITip {
  dos: string[];
  donts: string[];
}

export const TRYON_TIPS: AITip = {
  dos: [
    '鹅蛋脸适合大部分款式，推荐尝试收腰连衣裙突出曲线',
    '暖白皮搭暖色调（米白、驼色、珊瑚粉）更显气色',
    '高鼻梁可尝试V领或一字领，拉长颈部线条',
    '身高165cm建议选择高腰设计，优化身材比例',
  ],
  donts: [
    '避免过于宽松的oversize版型，容易显得臃肿',
    '冷色调（荧光绿、宝蓝）与暖白皮反差过大需谨慎',
    '避免横向条纹和 oversized 垫肩，会削弱鹅蛋脸的柔和感',
    '身高不足170cm慎选超长拖地裤，容易压个子',
  ],
};

export const MAKEUP_TIPS: AITip = {
  dos: [
    '鹅蛋脸适合自然眉形，柔和弧度更显温婉',
    '暖白皮推荐橘色调、豆沙色口红，提亮肤色',
    '杏仁眼适合内眼线+自然睫毛，打造无辜感',
    '柳叶眉可搭配淡粉色腮红，营造元气少女感',
  ],
  donts: [
    '避免过深修容，鹅蛋脸轮廓已足够柔和',
    '避开荧光粉、玫紫色口红，与暖白皮冲突显黑',
    '慎用浓黑粗眼线，杏仁眼会被压小显得无神',
    '避免大面积亮片高光，五官精致适合低调光泽',
  ],
};
