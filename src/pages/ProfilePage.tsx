import React, { useState } from 'react';
import { Settings, Shirt, Sparkles, Clock, Upload, Lightbulb, Coins, UserCheck, TrendingUp, Wallet, Plus, ArrowLeft, Trash2, Bell, Moon, Shield, ChevronRight, Scissors, MapPin, Phone, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { USER_PROFILE, GUANGHE_BALANCE, GUANGHE_TRANSACTIONS, CLOTHING_ITEMS, MAKEUP_STYLES } from '../lib/mockData';
import { useLayout } from '../contexts/LayoutContext';

type MenuView = 'main' | 'records-tryon' | 'records-makeup' | 'upload-clothing' | 'upload-makeup' | 'inspiration' | 'settings' | 'guanghe-records' | 'makeup-service';

export const ProfilePage: React.FC = () => {
  const [menuView, setMenuView] = useState<MenuView>('main');
  const { setShowBottomNav } = useLayout();

  const handleOpenMenu = (view: MenuView) => {
    setMenuView(view);
    setShowBottomNav(false);
  };

  const handleBack = () => {
    setMenuView('main');
    setShowBottomNav(true);
  };

  if (menuView !== 'main') {
    return <MenuDetailPage view={menuView} onBack={handleBack} />;
  }

  const stats = [
    { label: '试装次数', value: 128 },
    { label: '试妆次数', value: 56 },
    { label: '收藏数量', value: 32 },
  ];

  const menuItems = [
    { icon: <Clock size={20} className="text-blue-500" />, label: '试装记录', view: 'records-tryon' as MenuView },
    { icon: <Sparkles size={20} className="text-purple-500" />, label: '试妆记录', view: 'records-makeup' as MenuView },
    { icon: <Shirt size={20} className="text-orange-500" />, label: '上传服装', view: 'upload-clothing' as MenuView },
    { icon: <Upload size={20} className="text-green-500" />, label: '上传妆容', view: 'upload-makeup' as MenuView },
    { icon: <Scissors size={20} className="text-pink-500" />, label: '妆造服务', view: 'makeup-service' as MenuView },
    { icon: <Lightbulb size={20} className="text-yellow-500" />, label: '穿搭灵感', view: 'inspiration' as MenuView },
    { icon: <Wallet size={20} className="text-cyan-500" />, label: '光合记录', view: 'guanghe-records' as MenuView },
    { icon: <Settings size={20} className="text-gray-500" />, label: '设置', view: 'settings' as MenuView },
  ];

  return (
    <div className="px-4 pt-10 pb-10 bg-[#F8F9FA]">
      <div className="flex flex-col items-center mb-6">
        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden">
            <img src="https://modao.cc/agent-py/media/generated_images/2026-06-02/f17d85dddad24998940e00eda599c3d4.jpg#desc=User%20Avatar" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 w-8 h-8 bg-[#FFD93D] rounded-full flex items-center justify-center border-2 border-white">
            <span className="text-xs">👑</span>
          </div>
        </div>
        <h2 className="text-xl font-bold text-[#2D3436]">时尚弄潮儿</h2>
        <p className="text-sm text-[#636E72] mt-1">记录美，发现美，创造美</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-4 rounded-2xl text-center shadow-sm border border-gray-50">
            <div className="text-lg font-bold text-[#FF6B6B]">{stat.value}</div>
            <div className="text-[10px] text-[#636E72] mt-1">{stat.label}</div>
          </div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-50 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2"><Coins size={20} className="text-[#FFD93D]" /><h3 className="text-base font-bold text-[#2D3436]">光合豆</h3></div>
          <span className="text-[10px] text-gray-400">仅限消费，不可提现</span>
        </div>
        <div className="bg-gradient-to-br from-[#FFF9F0] to-[#FFFCF5] rounded-2xl p-4 mb-4 border border-[#FFD93D]/20">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[10px] text-gray-400 mb-1">当前余额</div>
              <div className="flex items-baseline gap-1"><Coins size={22} className="text-[#FFD93D]" /><span className="text-3xl font-bold text-[#2D3436]">{GUANGHE_BALANCE.balance.toLocaleString()}</span></div>
            </div>
            <motion.button whileTap={{ scale: 0.95 }} className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-[#FFD93D] to-[#FFB800] text-white rounded-full text-sm font-bold shadow-md active:scale-95 transition-transform"><Plus size={16} />充值</motion.button>
          </div>
          <div className="flex gap-6 mt-3 pt-3 border-t border-[#FFD93D]/20">
            <div><div className="text-[10px] text-gray-400">累计获得</div><div className="text-sm font-bold text-green-600">+{GUANGHE_BALANCE.totalEarned.toLocaleString()}</div></div>
            <div><div className="text-[10px] text-gray-400">累计消费</div><div className="text-sm font-bold text-[#FF6B6B]">-{GUANGHE_BALANCE.totalSpent.toLocaleString()}</div></div>
          </div>
        </div>
        <div
          onClick={() => handleOpenMenu('guanghe-records')}
          className="flex items-center justify-between py-2 px-1 cursor-pointer active:bg-gray-50 rounded-lg -mx-1 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Wallet size={14} className="text-gray-400" />
            <span className="text-xs text-[#636E72]">交易记录</span>
          </div>
          <ChevronRight size={14} className="text-gray-300" />
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-50 mb-6">
        <div className="flex items-center gap-2 mb-4"><UserCheck size={20} className="text-[#FF6B6B]" /><h3 className="text-base font-bold text-[#2D3436]">个人档案</h3><span className="text-[10px] text-gray-400 ml-auto">上次更新：{USER_PROFILE.lastUpdated}</span></div>
        <div className="bg-[#FFF9F9] rounded-2xl p-4 mb-3">
          <div className="text-[10px] text-gray-400 mb-2">面部特征</div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 mb-3">
            <div className="flex justify-between"><span className="text-xs text-gray-500">脸型</span><span className="text-xs font-bold text-[#2D3436]">{USER_PROFILE.faceShape}</span></div>
            <div className="flex justify-between"><span className="text-xs text-gray-500">肤色</span><span className="text-xs font-bold text-[#2D3436]">{USER_PROFILE.skinTone}</span></div>
          </div>
          <div className="flex flex-wrap gap-1.5">{USER_PROFILE.features.map((f) => (<span key={f} className="px-2 py-0.5 bg-white text-[11px] text-[#2D3436] rounded-full border border-gray-100">{f}</span>))}</div>
        </div>
        <div className="bg-[#F0F7FF] rounded-2xl p-4 mb-4">
          <div className="text-[10px] text-gray-400 mb-2">身形数据</div>
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-xl p-2.5 text-center"><div className="text-[10px] text-gray-400">身高</div><div className="text-sm font-bold text-[#2D3436] mt-0.5">{USER_PROFILE.height}cm</div></div>
            <div className="bg-white rounded-xl p-2.5 text-center"><div className="text-[10px] text-gray-400">体重</div><div className="text-sm font-bold text-[#2D3436] mt-0.5">{USER_PROFILE.weight}kg</div></div>
            <div className="bg-white rounded-xl p-2.5 text-center"><div className="text-[10px] text-gray-400">体型</div><div className="text-sm font-bold text-[#2D3436] mt-0.5">{USER_PROFILE.bodyType}</div></div>
          </div>
        </div>
        <p className="text-[10px] text-gray-400 mb-3">系统留存您的五官身形数据，下次测算时将免重复上传照片，更快获得 AI 分析与推荐。</p>
        <div className="flex gap-3">
          <button className="flex-1 py-3 bg-gradient-to-r from-[#FF6B6B] to-[#FF8E8E] text-white text-xs font-bold rounded-xl active:scale-95 transition-transform">更新档案</button>
          <button className="flex-1 py-3 bg-white text-[#FF6B6B] text-xs font-bold rounded-xl border border-[#FF6B6B]/30 active:scale-95 transition-transform">重新拍摄</button>
        </div>
      </motion.div>

      <div className="grid grid-cols-4 gap-3 mb-6">
        {menuItems.map((item) => (
          <motion.div key={item.label} whileTap={{ scale: 0.95 }} onClick={() => handleOpenMenu(item.view)} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 flex flex-col items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">{item.icon}</div>
            <span className="text-[11px] font-medium text-[#2D3436] text-center leading-tight">{item.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 bg-gradient-to-r from-[#FF6B6B] to-[#FFD93D] rounded-[24px] p-6 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="font-bold text-lg mb-1">升级专业版</h3>
          <p className="text-xs opacity-90">解锁 100+ 专属服装与高级 AI 算法</p>
          <button className="mt-4 px-6 py-2 bg-white text-[#FF6B6B] rounded-full text-xs font-bold shadow-md">立即了解</button>
        </div>
        <div className="absolute top-0 right-0 -mr-4 -mt-4 opacity-20"><Sparkles size={120} /></div>
      </div>
    </div>
  );
};

function MenuDetailPage({ view, onBack }: { view: MenuView; onBack: () => void }) {
  const titleMap: Record<string, string> = {
    'records-tryon': '试装记录',
    'records-makeup': '试妆记录',
    'upload-clothing': '上传服装参考',
    'upload-makeup': '上传妆容参考',
    'inspiration': '穿搭灵感',
    'settings': '设置',
    'guanghe-records': '光合记录',
    'makeup-service': '妆造服务',
  };
  const title = titleMap[view] || '';

  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-[#F8F9FA]">
      <header className="px-4 py-4 flex items-center bg-white border-b border-gray-50 shrink-0">
        <button onClick={onBack} className="p-2"><ArrowLeft /></button>
        <h2 className="text-lg font-bold flex-1 text-center mr-8">{title}</h2>
      </header>
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {view === 'records-tryon' && <RecordsPage type="tryon" />}
        {view === 'records-makeup' && <RecordsPage type="makeup" />}
        {view === 'upload-clothing' && <UploadPage type="clothing" />}
        {view === 'upload-makeup' && <UploadPage type="makeup" />}
        {view === 'inspiration' && <InspirationPage />}
        {view === 'settings' && <SettingsPage />}
        {view === 'guanghe-records' && <GuanghePage />}
        {view === 'makeup-service' && <MakeupServicePage />}
      </div>
    </div>
  );
}

function RecordsPage({ type }: { type: 'tryon' | 'makeup' }) {
  const items = type === 'tryon' ? CLOTHING_ITEMS : MAKEUP_STYLES;
  return (
    <div className="px-4 py-4">
      {items.slice(0, 8).map((item, i) => (
        <div key={item.id} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-50 flex gap-3 mb-3">
          <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#2D3436] truncate">{item.name}</span>
              <span className="text-[10px] px-2 py-0.5 bg-[#FFF0F0] text-[#FF6B6B] rounded-full shrink-0 ml-2">{item.style || (item as any).style}</span>
            </div>
            <p className="text-[11px] text-[#636E72] mt-1 line-clamp-1">{(item as any).description || 'AI 生成效果'}</p>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-[10px] text-gray-400">{['今天', '昨天', '2天前', '3天前', '一周前', '2周前', '3周前', '1个月前'][i]}</span>
              <button className="text-[10px] text-[#FF6B6B] font-medium">查看效果</button>
              <button className="text-[10px] text-gray-400 flex items-center gap-0.5 ml-auto"><Trash2 size={10} />删除</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function UploadPage({ type }: { type: 'clothing' | 'makeup' }) {
  return (
    <div className="px-4 py-8 flex flex-col items-center">
      <div className="w-full aspect-[3/4] border-2 border-dashed border-[#FF6B6B]/30 bg-[#FFF9F9] rounded-3xl flex flex-col items-center justify-center mb-6">
        <div className="w-20 h-20 bg-[#FF6B6B]/10 rounded-full flex items-center justify-center mb-4">
          <Upload className="text-[#FF6B6B]" size={32} />
        </div>
        <p className="text-[#2D3436] font-semibold text-sm">点击上传{type === 'clothing' ? '服装' : '妆容'}参考图</p>
        <p className="text-[#636E72] text-xs mt-2 px-8 text-center">支持 JPG/PNG 格式，文件大小不超过 10MB</p>
      </div>
      <div className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-50">
        <h4 className="text-sm font-bold text-[#2D3436] mb-3">上传说明</h4>
        <ul className="space-y-2">
          {type === 'clothing' ? (
            <>
              <li className="text-xs text-[#636E72] flex items-start gap-2"><span className="w-1 h-1 bg-[#FF6B6B] rounded-full mt-1.5 shrink-0" />清晰展示服装款式与细节</li>
              <li className="text-xs text-[#636E72] flex items-start gap-2"><span className="w-1 h-1 bg-[#FF6B6B] rounded-full mt-1.5 shrink-0" />建议纯色背景，避免复杂场景</li>
              <li className="text-xs text-[#636E72] flex items-start gap-2"><span className="w-1 h-1 bg-[#FF6B6B] rounded-full mt-1.5 shrink-0" />AI 将分析版型与材质，生成试穿效果</li>
            </>
          ) : (
            <>
              <li className="text-xs text-[#636E72] flex items-start gap-2"><span className="w-1 h-1 bg-[#FF6B6B] rounded-full mt-1.5 shrink-0" />正面高清妆容照片效果更佳</li>
              <li className="text-xs text-[#636E72] flex items-start gap-2"><span className="w-1 h-1 bg-[#FF6B6B] rounded-full mt-1.5 shrink-0" />光线均匀自然光下拍摄</li>
              <li className="text-xs text-[#636E72] flex items-start gap-2"><span className="w-1 h-1 bg-[#FF6B6B] rounded-full mt-1.5 shrink-0" />AI 将提取妆容色彩与技法供您尝试</li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
}

function InspirationPage() {
  const allItems = [...CLOTHING_ITEMS.slice(0, 4), ...MAKEUP_STYLES.slice(0, 4)];
  return (
    <div className="px-4 py-4">
      <div className="grid grid-cols-2 gap-3">
        {allItems.map((item) => (
          <motion.div key={item.id} whileTap={{ scale: 0.95 }} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-50">
            <div className="aspect-square relative">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              <span className="absolute top-2 left-2 px-2 py-0.5 bg-black/40 backdrop-blur-sm text-white text-[9px] rounded-full">{item.style || (item as any).style}</span>
            </div>
            <div className="p-3"><p className="text-xs font-medium text-[#2D3436] truncate">{item.name}</p></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="px-4 py-4 space-y-3">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden">
        {[
          { icon: <Bell size={18} className="text-[#FF6B6B]" />, label: '消息推送', right: <Toggle defaultChecked /> },
          { icon: <Moon size={18} className="text-indigo-500" />, label: '深色模式', right: <Toggle /> },
          { icon: <Sparkles size={18} className="text-[#FFD93D]" />, label: 'AI 智能推荐', right: <Toggle defaultChecked /> },
        ].map((item, i, arr) => (
          <div key={item.label} className={`flex items-center justify-between px-5 py-4 ${i !== arr.length - 1 ? 'border-b border-gray-50' : ''}`}>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center">{item.icon}</div>
              <span className="text-sm text-[#2D3436]">{item.label}</span>
            </div>
            {item.right}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden">
        {[
          { icon: <Shield size={18} className="text-green-500" />, label: '隐私政策' },
          { icon: <Settings size={18} className="text-gray-400" />, label: '用户协议' },
          { icon: <Sparkles size={18} className="text-gray-400" />, label: '关于我们', desc: 'v1.0.0' },
        ].map((item, i, arr) => (
          <div key={item.label} className={`flex items-center justify-between px-5 py-4 cursor-pointer active:bg-gray-50 ${i !== arr.length - 1 ? 'border-b border-gray-50' : ''}`}>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center">{item.icon}</div>
              <span className="text-sm text-[#2D3436]">{item.label}</span>
            </div>
            <div className="flex items-center gap-1">
              {item.desc && <span className="text-xs text-gray-400">{item.desc}</span>}
              <ChevronRight size={16} className="text-gray-300" />
            </div>
          </div>
        ))}
      </div>

      <button className="w-full py-3 text-sm text-[#FF6B6B] font-medium bg-white rounded-2xl shadow-sm border border-gray-50 active:bg-gray-50">
        退出登录
      </button>
    </div>
  );
}

function GuanghePage() {
  const typeColors: Record<string, string> = {
    earn: 'text-green-600',
    spend: 'text-[#FF6B6B]',
    recharge: 'text-blue-600',
  };

  return (
    <div className="px-4 py-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden">
        {GUANGHE_TRANSACTIONS.map((tx, i, arr) => (
          <div key={tx.id} className={`flex items-center justify-between px-4 py-3 ${i !== arr.length - 1 ? 'border-b border-gray-50' : ''}`}>
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center ${tx.type === 'earn' ? 'bg-green-50' : tx.type === 'spend' ? 'bg-red-50' : 'bg-blue-50'}`}>
                {tx.type === 'earn' ? <TrendingUp size={16} className="text-green-600" /> : tx.type === 'spend' ? <Wallet size={16} className="text-[#FF6B6B]" /> : <Plus size={16} className="text-blue-600" />}
              </div>
              <div>
                <div className="text-sm font-medium text-[#2D3436]">{tx.description}</div>
                <div className="text-[10px] text-gray-400">{tx.time}</div>
              </div>
            </div>
            <span className={`text-sm font-bold ${typeColors[tx.type]}`}>{tx.type === 'spend' ? '-' : '+'}{tx.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MakeupServicePage() {
  const services = [
    { id: 1, name: '个人形象设计', price: '¥299起', desc: '专业造型师一对一，根据脸型身形定制穿搭方案', rating: 4.9, orders: 1280, icon: <Sparkles size={18} className="text-[#FF6B6B]" /> },
    { id: 2, name: '新娘妆造套餐', price: '¥1,888起', desc: '试妆+跟妆+造型三合一，打造完美婚礼造型', rating: 4.8, orders: 856, icon: <Sparkles size={18} className="text-pink-500" /> },
    { id: 3, name: '职业形象顾问', price: '¥399起', desc: '职场穿搭指导，面试/商务场合形象提升', rating: 4.7, orders: 632, icon: <Shirt size={18} className="text-blue-500" /> },
    { id: 4, name: '日常妆容教学', price: '¥199起', desc: '一对一化妆课程，学会适合自己脸型的日常妆', rating: 4.9, orders: 2150, icon: <Scissors size={18} className="text-purple-500" /> },
  ];

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="bg-gradient-to-r from-[#FFF0F5] to-[#FFF9F9] rounded-2xl p-5 border border-[#FF6B6B]/10">
        <div className="flex items-center gap-2 mb-2">
          <MapPin size={16} className="text-[#FF6B6B]" />
          <span className="text-sm font-bold text-[#2D3436]">附近门店</span>
        </div>
        <p className="text-xs text-[#636E72] mb-3">根据您的位置，为您推荐附近合作门店</p>
        <div className="flex items-center gap-2 bg-white rounded-xl p-3">
          <div className="w-8 h-8 bg-[#FF6B6B]/10 rounded-full flex items-center justify-center"><MapPin size={14} className="text-[#FF6B6B]" /></div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-[#2D3436]">时尚美学馆（旗舰店）</div>
            <div className="text-[10px] text-gray-400 truncate">朝阳区建国路88号 · 距您2.3km</div>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-[#FF6B6B] font-medium">
            <Phone size={12} />预约
          </div>
        </div>
      </div>

      <h4 className="text-sm font-bold text-[#2D3436] flex items-center gap-2">
        <Star size={16} className="text-[#FFD93D]" />热门服务
      </h4>

      {services.map((svc) => (
        <motion.div
          key={svc.id}
          whileTap={{ scale: 0.98 }}
          className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 flex items-start gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">{svc.icon}</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-[#2D3436]">{svc.name}</span>
              <span className="text-sm font-bold text-[#FF6B6B]">{svc.price}</span>
            </div>
            <p className="text-[11px] text-[#636E72] mt-1 line-clamp-1">{svc.desc}</p>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-0.5">
                <Star size={10} className="text-[#FFD93D] fill-[#FFD93D]" />
                <span className="text-[10px] text-gray-400">{svc.rating}</span>
              </div>
              <span className="text-[10px] text-gray-300">|</span>
              <span className="text-[10px] text-gray-400">{svc.orders}次预约</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function Toggle({ defaultChecked = false }: { defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <button
      onClick={() => setOn(!on)}
      className={`w-11 h-6 rounded-full relative transition-colors ${on ? 'bg-[#FF6B6B]' : 'bg-gray-200'}`}
    >
      <motion.div
        animate={{ x: on ? 20 : 2 }}
        className="w-5 h-5 bg-white rounded-full absolute top-0.5 shadow-sm"
      />
    </button>
  );
};
