import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  Flame,
  Shirt,
  Sparkles,
  Compass,
  Share2,
  Heart,
  Trophy,
  ChevronRight,
  ArrowLeft,
  MessageCircle,
  Bookmark,
} from 'lucide-react';
import { OUTFIT_SHARES, MAKEUP_SHARES, TASK_CHALLENGES } from '../lib/mockData';
import type { LucideIcon } from 'lucide-react';
import type { OutfitShare, MakeupShare, TaskChallenge } from '../types';

type Post = OutfitShare | MakeupShare;

const iconMap: Record<string, LucideIcon> = {
  Shirt,
  Sparkles,
  Compass,
  Share2,
  Heart,
  Trophy,
};

const difficultyColors: Record<string, string> = {
  easy: 'bg-green-50 text-green-600 border-green-200',
  medium: 'bg-orange-50 text-orange-600 border-orange-200',
  hard: 'bg-red-50 text-red-600 border-red-200',
};

const difficultyLabels: Record<string, string> = {
  easy: '简单',
  medium: '中等',
  hard: '挑战',
};

function isOutfitShare(post: Post): post is OutfitShare {
  return 'style' in post && !('makeupStyle' in post);
}

function TaskCard({ task, onClick }: { task: TaskChallenge; onClick: () => void }) {
  const Icon = iconMap[task.iconType] || Trophy;
  const progressPct = Math.round((task.progress / task.total) * 100);

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-3 min-w-[260px] flex-shrink-0 cursor-pointer"
    >
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6B6B] to-[#FFD93D] flex items-center justify-center flex-shrink-0">
        <Icon size={20} className="text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[#2D3436]">{task.title}</span>
          <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${difficultyColors[task.difficulty]}`}>
            {difficultyLabels[task.difficulty]}
          </span>
        </div>
        <p className="text-xs text-[#636E72] mt-1 truncate">{task.description}</p>
        <div className="mt-2 space-y-1">
          <div className="flex items-center justify-between text-[10px]">
            <span className="text-[#636E72]">进度 {task.progress}/{task.total}</span>
            <span className="text-[#FF6B6B] font-medium">{task.reward}</span>
          </div>
          <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-[#FF6B6B] to-[#FFD93D] rounded-full"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FeedCard({ item, onLike, onOpen }: { item: Post; onLike: (id: string) => void; onOpen: (item: Post) => void }) {
  const tag = isOutfitShare(item) ? item.style : item.makeupStyle;
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={() => onOpen(item)}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden min-w-[200px] max-w-[200px] flex-shrink-0 cursor-pointer"
    >
      <div className="relative">
        <img src={item.image} alt={tag} className="w-full h-48 object-cover" />
        <span className="absolute top-2 left-2 bg-black/50 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full">
          {tag}
        </span>
        <button
          onClick={(e) => { e.stopPropagation(); onLike(item.id); }}
          className="absolute bottom-2 right-2 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <Heart size={14} className={item.liked ? 'fill-[#FF6B6B] text-[#FF6B6B]' : 'text-gray-400'} />
        </button>
      </div>
      <div className="p-3">
        <div className="flex items-center gap-2">
          <img src={item.userAvatar} alt={item.userName} className="w-6 h-6 rounded-full object-cover" />
          <span className="text-xs font-medium text-[#2D3436] truncate">{item.userName}</span>
        </div>
        <p className="text-[11px] text-[#636E72] mt-1 line-clamp-2">{item.description}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-[10px] text-gray-400">{item.likes} 赞</span>
          <span className="text-[10px] text-gray-400">{item.time}</span>
        </div>
      </div>
    </motion.div>
  );
}

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [view, setView] = useState<'list' | 'detail'>('list');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [outfits, setOutfits] = useState(OUTFIT_SHARES);
  const [makeups, setMakeups] = useState(MAKEUP_SHARES);

  const handleLike = (id: string) => {
    setOutfits((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, liked: !item.liked, likes: item.liked ? item.likes - 1 : item.likes + 1 } : item
      )
    );
    setMakeups((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, liked: !item.liked, likes: item.liked ? item.likes - 1 : item.likes + 1 } : item
      )
    );
    if (selectedPost && selectedPost.id === id) {
      setSelectedPost((prev) => prev ? { ...prev, liked: !prev.liked, likes: prev.liked ? prev.likes - 1 : prev.likes + 1 } : null);
    }
  };

  const handleOpenPost = (item: Post) => {
    setSelectedPost(item);
    setView('detail');
  };

  const handleTaskClick = () => {
    navigate('/try-on');
  };

  if (view === 'detail' && selectedPost) {
    const tag = isOutfitShare(selectedPost) ? selectedPost.style : selectedPost.makeupStyle;
    return (
      <div className="fixed inset-0 z-[60] flex flex-col bg-white overflow-y-auto no-scrollbar">
        <div className="relative">
          <button
            onClick={() => setView('list')}
            className="absolute top-6 left-4 z-10 p-2 bg-black/30 backdrop-blur-md rounded-full text-white"
          >
            <ArrowLeft size={20} />
          </button>
          <img src={selectedPost.image} alt={tag} className="w-full aspect-[3/4] object-cover" />
          <span className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
            {tag}
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-3 mb-4">
            <img src={selectedPost.userAvatar} alt={selectedPost.userName} className="w-10 h-10 rounded-full object-cover" />
            <div className="flex-1">
              <div className="text-sm font-bold text-[#2D3436]">{selectedPost.userName}</div>
              <div className="text-[10px] text-gray-400">{selectedPost.time}</div>
            </div>
            <button className="px-4 py-2 bg-[#FFF0F0] text-[#FF6B6B] text-xs font-bold rounded-full active:scale-95 transition-transform">
              + 关注
            </button>
          </div>

          <p className="text-sm text-[#2D3436] leading-relaxed mb-4">{selectedPost.description}</p>

          <div className="flex items-center gap-6 py-3 border-y border-gray-50">
            <button onClick={() => handleLike(selectedPost.id)} className="flex items-center gap-1.5 text-sm text-[#636E72]">
              <Heart size={18} className={selectedPost.liked ? 'fill-[#FF6B6B] text-[#FF6B6B]' : ''} />
              <span>{selectedPost.likes}</span>
            </button>
            <button className="flex items-center gap-1.5 text-sm text-[#636E72]">
              <MessageCircle size={18} />
              <span>评论</span>
            </button>
            <button className="flex items-center gap-1.5 text-sm text-[#636E72]">
              <Bookmark size={18} />
              <span>收藏</span>
            </button>
            <button className="flex items-center gap-1.5 text-sm text-[#636E72] ml-auto">
              <Share2 size={18} />
            </button>
          </div>

          <div className="mt-4">
            <h4 className="text-sm font-bold text-[#2D3436] mb-3">同款搭配</h4>
            <div className="flex gap-3 overflow-x-auto no-scrollbar">
              {isOutfitShare(selectedPost)
                ? OUTFIT_SHARES.filter((i) => i.id !== selectedPost.id).slice(0, 4).map((item) => (
                    <FeedCard key={item.id} item={item} onLike={handleLike} onOpen={handleOpenPost} />
                  ))
                : MAKEUP_SHARES.filter((i) => i.id !== selectedPost.id).slice(0, 4).map((item) => (
                    <FeedCard key={item.id} item={item} onLike={handleLike} onOpen={handleOpenPost} />
                  ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pt-4 pb-10 bg-[#F8F9FA]">
      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mb-5"
      >
        <div className="flex items-center bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100">
          <Search size={18} className="text-gray-400 mr-3 flex-shrink-0" />
          <input
            type="text"
            placeholder="搜索穿搭、妆容、用户..."
            className="flex-1 bg-transparent text-sm text-[#2D3436] placeholder-gray-400 outline-none border-none"
          />
        </div>
      </motion.div>

      {/* Task Challenges */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <Flame size={18} className="text-[#FF6B6B]" />
            <h3 className="text-base font-bold text-[#2D3436]">任务挑战</h3>
          </div>
          <span className="text-xs text-[#FF6B6B] font-medium">全部</span>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mr-4 pr-4">
          {TASK_CHALLENGES.map((task) => (
            <TaskCard key={task.id} task={task} onClick={handleTaskClick} />
          ))}
        </div>
      </section>

      {/* User Outfit Photos */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-[#2D3436]">用户装照</h3>
          <div className="flex items-center gap-1 text-xs text-[#636E72]">
            <span>更多</span>
            <ChevronRight size={14} />
          </div>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mr-4 pr-4">
          {outfits.map((item) => (
            <FeedCard key={item.id} item={item} onLike={handleLike} onOpen={handleOpenPost} />
          ))}
        </div>
      </section>

      {/* Makeup Sharing */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-[#2D3436]">妆容分享</h3>
          <div className="flex items-center gap-1 text-xs text-[#636E72]">
            <span>更多</span>
            <ChevronRight size={14} />
          </div>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mr-4 pr-4">
          {makeups.map((item) => (
            <FeedCard key={item.id} item={item} onLike={handleLike} onOpen={handleOpenPost} />
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <motion.div
        whileTap={{ scale: 0.98 }}
        onClick={() => navigate('/try-on')}
        className="bg-gradient-to-r from-[#FF6B6B] via-[#FF8E8E] to-[#FFD93D] rounded-[20px] p-5 text-white relative overflow-hidden cursor-pointer"
      >
        <div className="relative z-10">
          <h3 className="font-bold text-base mb-1">参与妆容调整，赢取专属奖励</h3>
          <p className="text-xs opacity-90 leading-relaxed">每天尝试新妆容、分享搭配心得，<br />积累积分解锁更多风格！</p>
          <button className="mt-3 px-5 py-2 bg-white text-[#FF6B6B] rounded-full text-xs font-bold shadow-md active:scale-95 transition-transform">
            开始挑战
          </button>
        </div>
        <div className="absolute top-0 right-0 -mr-2 -mt-2 opacity-15">
          <Trophy size={100} />
        </div>
      </motion.div>
    </div>
  );
};
