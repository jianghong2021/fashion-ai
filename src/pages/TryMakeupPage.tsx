import React, { useState, useEffect } from 'react';
import { History, Camera, RefreshCcw, Share2, ArrowLeft, Check, Sparkles, Coins } from 'lucide-react';
import { MAKEUP_STYLES, AI_ANALYSIS, MAKEUP_PRODUCTS, MAKEUP_TIPS, GUANGHE_BALANCE } from '../lib/mockData';
import { MakeupStyle, AIAnalysis } from '../types';
import { motion } from 'framer-motion';
import { AIAnalysisView } from '../components/AIAnalysisView';
import { useLayout } from '../contexts/LayoutContext';

export const TryMakeupPage: React.FC = () => {
  const [view, setView] = useState<'list' | 'detail' | 'camera' | 'analysis' | 'tuning' | 'loading' | 'result'>('list');
  const [selectedItem, setSelectedItem] = useState<MakeupStyle | null>(null);
  const [analysis] = useState<AIAnalysis>(AI_ANALYSIS);
  const { setShowBottomNav } = useLayout();

  const [brows, setBrows] = useState('自然眉');
  const [lipstickColor, setLipstickColor] = useState('#FF4D4D');
  const [lipstickTexture, setLipstickTexture] = useState('哑光');
  const [blushLevel, setBlushLevel] = useState(50);
  const [hairStyle, setHairStyle] = useState('长直发');

  useEffect(() => {
    setShowBottomNav(view === 'list');
  }, [view, setShowBottomNav]);

  const renderContent = () => {
    switch (view) {
      case 'list':
        return (
          <div className="px-4 pt-6">
            <header className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-[#2D3436]">AI 试妆间</h1>
              <button className="p-2 bg-white rounded-full shadow-sm text-[#FF6B6B]">
                <History size={20} />
              </button>
            </header>
            <div className="space-y-4">
              {MAKEUP_STYLES.map((item) => (
                <motion.div
                  key={item.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => { setSelectedItem(item); setView('detail'); }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-50 flex h-32"
                >
                  <div className="w-32 shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-center">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <span className="text-[10px] px-2 py-0.5 bg-[#FFF0F0] text-[#FF6B6B] rounded-md font-bold">{item.style}</span>
                    </div>
                    <p className="text-xs text-[#636E72] mt-1 line-clamp-2">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'detail':
        return (
          <div className="flex flex-col h-full bg-white">
            <div className="relative h-2/3">
              <button onClick={() => setView('list')} className="absolute top-6 left-4 z-10 p-2 bg-white/50 backdrop-blur-md rounded-full">
                <ArrowLeft size={20} />
              </button>
              <img src={selectedItem?.image} alt={selectedItem?.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 p-6 bg-white rounded-t-[32px] -mt-8 relative shadow-2xl flex flex-col">
              <h2 className="text-2xl font-bold mb-2">{selectedItem?.name}</h2>
              <p className="text-[#636E72] mb-6">{selectedItem?.description}</p>
              <div className="flex-1">
                <h4 className="text-sm font-bold mb-3">包含效果：</h4>
                <div className="flex flex-wrap gap-2">
                  {['立体修容', '自然眉形', '渐变唇色', '元气腮红'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-50 text-gray-500 text-xs rounded-full border border-gray-100">{tag}</span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setView('camera')}
                className="w-full py-4 bg-[#FF6B6B] text-white font-bold rounded-2xl shadow-lg shadow-[#FF6B6B]/30 active:scale-95 transition-transform mt-6"
              >
                开始试妆
              </button>
            </div>

            {selectedItem && (
              <div className="px-6 pb-8">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-bold text-[#2D3436]">相关商品</h4>
                  <span className="text-[10px] text-gray-400">广告</span>
                </div>
                <div className="flex gap-3 overflow-x-auto no-scrollbar -mr-6 pr-6">
                  {MAKEUP_PRODUCTS.map((product) => (
                    <motion.a
                      key={product.id}
                      whileTap={{ scale: 0.95 }}
                      href={product.buyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="shrink-0 w-40 bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
                    >
                      <div className="aspect-square relative">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-black/40 backdrop-blur-sm text-[9px] font-medium rounded text-white">
                          {product.source}
                        </span>
                      </div>
                      <div className="p-2.5">
                        <p className="text-xs text-[#2D3436] leading-tight line-clamp-2 mb-1.5">{product.name}</p>
                        <div className="flex items-baseline gap-1">
                          <span className="text-sm font-bold text-[#FF6B6B]">&yen;{product.price}</span>
                          {product.originalPrice && (
                            <span className="text-[10px] text-gray-400 line-through">&yen;{product.originalPrice}</span>
                          )}
                        </div>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case 'camera':
        return (
          <div className="h-full bg-black relative flex flex-col">
            <div className="flex-1 flex items-center justify-center relative">
              <div className="w-72 h-96 border-2 border-white/30 rounded-[100px] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <img src="https://modao.cc/agent-py/media/generated_images/2026-06-02/5a6edcbc87434bdebb78260c203aff53.jpg#desc=Camera%20Preview" className="w-full h-full object-cover opacity-60" />
              </div>
              <button onClick={() => setView('detail')} className="absolute top-6 left-4 p-2 text-white">
                <ArrowLeft size={24} />
              </button>
            </div>
            <div className="h-40 flex items-center justify-center bg-black">
              <button
                onClick={() => setView('analysis')}
                className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center active:scale-90 transition-transform"
              >
                <div className="w-16 h-16 bg-white rounded-full" />
              </button>
            </div>
          </div>
        );

      case 'analysis':
        return (
          <AIAnalysisView
            analysis={analysis}
            tips={MAKEUP_TIPS}
            cost={5}
            balance={GUANGHE_BALANCE.balance}
            onBack={() => setView('camera')}
            onContinue={() => setView('tuning')}
            buttonLabel="继续试妆"
            className="h-full flex flex-col bg-[#F8F9FA]"
            scrollableClass="flex-1 px-4 py-6 space-y-5 overflow-y-auto no-scrollbar"
          />
        );

      case 'tuning':
        return (
          <div className="h-full flex flex-col bg-[#F8F9FA]">
            <div className="h-2/5 relative bg-white">
              <img src="https://modao.cc/agent-py/media/generated_images/2026-06-02/f4a30a50851943b2b5c2987baf68e5d5.jpg#desc=Selfie%20for%20Tuning" className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 right-4 flex justify-between">
                <button onClick={() => setView('analysis')} className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white"><ArrowLeft size={20} /></button>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 bg-black/30 backdrop-blur-md rounded-full px-3 py-1.5">
                    <Coins size={12} className="text-[#FFD93D]" />
                    <span className="text-white text-[10px] font-medium">5 光合豆</span>
                  </div>
                  <button onClick={() => { setView('loading'); setTimeout(() => setView('result'), 2000); }} className="px-4 py-2 bg-[#FF6B6B] text-white rounded-full font-bold text-sm">生成妆容</button>
                </div>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8 no-scrollbar">
              <section>
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2"><span className="w-1 h-4 bg-[#FF6B6B] rounded-full" /> 眉毛</h3>
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                  {['自然眉', '挑眉', '平眉', '柳叶眉'].map(b => (
                    <button key={b} onClick={() => setBrows(b)} className={`shrink-0 px-4 py-2 rounded-xl text-xs font-medium transition-all ${brows === b ? 'bg-[#FF6B6B] text-white shadow-md' : 'bg-white text-gray-500 border border-gray-100'}`}>{b}</button>
                  ))}
                </div>
              </section>
              <section>
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2"><span className="w-1 h-4 bg-[#FF6B6B] rounded-full" /> 口红</h3>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex gap-3">
                    {['#FF4D4D', '#E84393', '#D63031', '#FF7675'].map(color => (
                      <button key={color} onClick={() => setLipstickColor(color)} style={{ backgroundColor: color }} className={`w-8 h-8 rounded-full border-2 transition-transform ${lipstickColor === color ? 'border-white scale-125 shadow-lg' : 'border-transparent'}`} />
                    ))}
                  </div>
                  <div className="flex bg-white rounded-lg p-1 border border-gray-100">
                    {['哑光', '水光'].map(t => (
                      <button key={t} onClick={() => setLipstickTexture(t)} className={`px-3 py-1 rounded-md text-[10px] font-bold transition-colors ${lipstickTexture === t ? 'bg-[#FF6B6B] text-white' : 'text-gray-400'}`}>{t}</button>
                    ))}
                  </div>
                </div>
              </section>
              <section>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold flex items-center gap-2"><span className="w-1 h-4 bg-[#FF6B6B] rounded-full" /> 腮红浓淡</h3>
                  <span className="text-xs font-bold text-[#FF6B6B]">{blushLevel}%</span>
                </div>
                <input type="range" min="0" max="100" value={blushLevel} onChange={(e) => setBlushLevel(parseInt(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#FF6B6B]" />
              </section>
              <section>
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2"><span className="w-1 h-4 bg-[#FF6B6B] rounded-full" /> 发型选择</h3>
                <div className="grid grid-cols-3 gap-3">
                  {['长直发', '大波浪', '法式短发'].map(h => (
                    <button key={h} onClick={() => setHairStyle(h)} className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all relative ${hairStyle === h ? 'border-[#FF6B6B] shadow-md' : 'border-transparent bg-white'}`}>
                      <img src="https://modao.cc/agent-py/media/generated_images/2026-06-02/3016529db263441f9ecd90eb0c73a36f.jpg#desc=%E9%AB%98%E8%B4%A8%E9%87%8F%E7%A4%BA%E4%BE%8B" className="w-full h-full object-cover" />
                      {hairStyle === h && <div className="absolute top-1 right-1 bg-[#FF6B6B] text-white rounded-full p-0.5"><Check size={10} /></div>}
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </div>
        );

      case 'loading':
        return (
          <div className="h-full flex flex-col items-center justify-center bg-white px-8">
            <div className="relative">
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-24 h-24 bg-[#FF6B6B]/10 rounded-full flex items-center justify-center">
                <Sparkles className="text-[#FF6B6B]" size={40} />
              </motion.div>
            </div>
            <h2 className="text-2xl font-bold mt-8 mb-2">正在生成妆容...</h2>
            <p className="text-[#636E72] text-center">正在应用精细化参数，打造您的专属潮流妆感</p>
            <p className="text-xs text-[#FF6B6B] mt-2">消耗 5 光合豆</p>
          </div>
        );

      case 'result':
        return (
          <div className="h-full flex flex-col bg-white">
            <header className="px-4 py-4 flex justify-between items-center">
              <button onClick={() => setView('list')} className="p-2"><ArrowLeft /></button>
              <h2 className="text-xl font-bold">试妆效果</h2>
              <div className="w-10" />
            </header>
            <div className="flex-1 px-4">
              <div className="w-full h-full rounded-3xl overflow-hidden shadow-2xl relative">
                <img src="https://modao.cc/agent-py/media/generated_images/2026-06-02/5e4c8ff275be49f798556544d016e581.jpg#desc=AI%20Makeup%20Result" alt="Result" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4 pb-safe">
              <button onClick={() => setView('tuning')} className="flex items-center justify-center gap-2 py-4 border-2 border-[#FF6B6B] text-[#FF6B6B] font-bold rounded-2xl active:scale-95 transition-transform">
                <RefreshCcw size={18} />重新调整
              </button>
              <button className="flex items-center justify-center gap-2 py-4 bg-[#FF6B6B] text-white font-bold rounded-2xl shadow-lg active:scale-95 transition-transform">
                <Share2 size={18} />保存分享
              </button>
            </div>
          </div>
        );
    }
  };

  return <div className="h-full">{renderContent()}</div>;
};
