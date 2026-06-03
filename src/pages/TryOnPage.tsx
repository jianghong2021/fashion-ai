import React, { useState, useEffect } from 'react';
import { Bell, Upload, RefreshCcw, Share2, ArrowLeft, Sparkles } from 'lucide-react';
import {
  CLOTHING_ITEMS,
  TOP_STYLES, TOP_COLORS,
  PANTS_STYLES, PANTS_COLORS,
  SHOE_STYLES, SHOE_COLORS,
  AI_ANALYSIS,
  PRESET_MAKEUPS,
  CLOTHING_PRODUCTS,
  TRYON_TIPS,
  GUANGHE_BALANCE,
} from '../lib/mockData';
import { ClothingItem, AIAnalysis, PresetMakeup } from '../types';
import { motion } from 'framer-motion';
import { AIAnalysisView } from '../components/AIAnalysisView';
import { AdjustPanel } from '../components/tryon/AdjustPanel';
import { useLayout } from '../contexts/LayoutContext';

export const TryOnPage: React.FC = () => {
  const [view, setView] = useState<'list' | 'detail' | 'upload' | 'analysis' | 'adjust' | 'loading' | 'result'>('list');
  const [selectedItem, setSelectedItem] = useState<ClothingItem | null>(null);
  const [analysis] = useState<AIAnalysis>(AI_ANALYSIS);
  const [selectedMakeup, setSelectedMakeup] = useState<PresetMakeup>(PRESET_MAKEUPS[0]);
  const { setShowBottomNav } = useLayout();

  const [selectedTop, setSelectedTop] = useState(TOP_STYLES[0]);
  const [selectedTopColor, setSelectedTopColor] = useState(TOP_COLORS[0]);
  const [selectedPants, setSelectedPants] = useState(PANTS_STYLES[0]);
  const [selectedPantsColor, setSelectedPantsColor] = useState(PANTS_COLORS[0]);
  const [selectedShoes, setSelectedShoes] = useState(SHOE_STYLES[0]);
  const [selectedShoesColor, setSelectedShoesColor] = useState(SHOE_COLORS[0]);

  useEffect(() => {
    setShowBottomNav(view === 'list');
  }, [view, setShowBottomNav]);

  const renderContent = () => {
    switch (view) {
      case 'list':
        return (
          <div className="px-4 pt-6">
            <header className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-[#2D3436]">AI 试装间</h1>
              <button className="p-2 bg-white rounded-full shadow-sm text-[#FF6B6B]">
                <Bell size={20} />
              </button>
            </header>
            <div className="grid grid-cols-2 gap-4 pb-4">
              {CLOTHING_ITEMS.map((item) => (
                <motion.div
                  key={item.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { setSelectedItem(item); setView('detail'); }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-50"
                >
                  <div className="aspect-[3/4] relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    <div className="absolute top-2 left-2">
                      <span className="px-2 py-1 bg-white/80 backdrop-blur-sm text-[10px] font-bold rounded-lg text-[#FF6B6B]">{item.style}</span>
                    </div>
                  </div>
                  <div className="p-3"><h3 className="text-sm font-semibold truncate">{item.name}</h3></div>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'detail':
        return (
          <div className="fixed inset-0 z-[60] flex flex-col bg-white overflow-y-auto no-scrollbar">
            <div className="relative h-[60vh] shrink-0">
              <button onClick={() => setView('list')} className="absolute top-6 left-4 z-10 p-2 bg-white/50 backdrop-blur-md rounded-full">
                <ArrowLeft size={20} />
              </button>
              <img src={selectedItem?.image} alt={selectedItem?.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 p-6 bg-white rounded-t-[32px] -mt-8 relative shadow-2xl">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold">{selectedItem?.name}</h2>
                  <p className="text-[#636E72] mt-1">{selectedItem?.style} | 潮流新款</p>
                </div>
                <span className="px-3 py-1 bg-[#FFF0F0] text-[#FF6B6B] text-sm font-bold rounded-full">AI 可试</span>
              </div>
              <p className="text-sm text-[#636E72] leading-relaxed mb-8">
                这款{selectedItem?.name}采用了高品质面料，设计灵感源自{selectedItem?.style}。通过 AI 技术，您可以立刻看到自己穿上它的样子。
              </p>
              <button
                onClick={() => setView('upload')}
                className="w-full py-4 bg-gradient-to-r from-[#FF6B6B] to-[#FF8E8E] text-white font-bold rounded-2xl shadow-lg shadow-[#FF6B6B]/30 active:scale-95 transition-transform"
              >
                开始试装
              </button>
            </div>

            {selectedItem && (
              <div className="px-6 pb-8">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-bold text-[#2D3436]">相关商品</h4>
                  <span className="text-[10px] text-gray-400">广告</span>
                </div>
                <div className="flex gap-3 overflow-x-auto no-scrollbar -mr-6 pr-6">
                  {CLOTHING_PRODUCTS.map((product) => (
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

      case 'upload':
        return (
          <div className="fixed inset-0 z-[60] px-6 pt-12 text-center h-full flex flex-col bg-white">
            <header className="flex items-center mb-12">
              <button onClick={() => setView('detail')} className="p-2"><ArrowLeft /></button>
              <h2 className="text-xl font-bold flex-1 text-center mr-8">上传您的照片</h2>
            </header>
            <div className="flex-1 flex flex-col items-center justify-center">
              <div
                onClick={() => setView('analysis')}
                className="w-full aspect-[3/4] bg-dashed border-2 border-dashed border-[#FF6B6B]/30 bg-[#FFF9F9] rounded-3xl flex flex-col items-center justify-center cursor-pointer group hover:bg-[#FFF0F0] transition-colors"
              >
                <div className="w-20 h-20 bg-[#FF6B6B]/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="text-[#FF6B6B]" size={32} />
                </div>
                <p className="text-[#2D3436] font-semibold">点击或拖拽上传全身照</p>
                <p className="text-[#636E72] text-xs mt-2 px-8">为了保证试装效果，请确保光线充足，尽量穿着贴身衣物</p>
              </div>
            </div>
            <div className="py-8"><p className="text-xs text-[#636E72]">上传即代表您同意我们的《用户服务协议》</p></div>
          </div>
        );

      case 'analysis':
        return (
          <AIAnalysisView
            analysis={analysis}
            tips={TRYON_TIPS}
            cost={10}
            balance={GUANGHE_BALANCE.balance}
            onBack={() => setView('upload')}
            onContinue={() => setView('adjust')}
          />
        );

      case 'adjust':
        return (
          <AdjustPanel
            onBack={() => setView('analysis')}
            onGenerate={() => { setView('loading'); setTimeout(() => setView('result'), 2000); }}
            cost={10}
            balance={GUANGHE_BALANCE.balance}
            selectedTop={selectedTop} setSelectedTop={setSelectedTop}
            selectedTopColor={selectedTopColor} setSelectedTopColor={setSelectedTopColor}
            selectedPants={selectedPants} setSelectedPants={setSelectedPants}
            selectedPantsColor={selectedPantsColor} setSelectedPantsColor={setSelectedPantsColor}
            selectedShoes={selectedShoes} setSelectedShoes={setSelectedShoes}
            selectedShoesColor={selectedShoesColor} setSelectedShoesColor={setSelectedShoesColor}
            selectedMakeup={selectedMakeup} setSelectedMakeup={setSelectedMakeup}
          />
        );

      case 'loading':
        return (
          <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-white px-8">
            <div className="relative">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-32 h-32 border-4 border-[#FF6B6B]/20 border-t-[#FF6B6B] rounded-full" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="text-[#FF6B6B] animate-pulse" size={40} />
              </div>
            </div>
            <h2 className="text-2xl font-bold mt-8 mb-2">正在生成试装照...</h2>
            <p className="text-[#636E72] text-center">AI 正在为您匹配面料纹理与光影效果，请稍等片刻</p>
            <p className="text-xs text-[#FF6B6B] mt-2">消耗 10 光合豆</p>
            <div className="w-full bg-gray-100 h-1.5 rounded-full mt-8 overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 2 }} className="h-full bg-gradient-to-r from-[#FF6B6B] to-[#FFD93D]" />
            </div>
          </div>
        );

      case 'result':
        return (
          <div className="fixed inset-0 z-[60] flex flex-col bg-white">
            <header className="px-4 py-4 flex justify-between items-center">
              <button onClick={() => setView('list')} className="p-2"><ArrowLeft /></button>
              <h2 className="text-xl font-bold">试装效果</h2>
              <div className="w-10" />
            </header>
            <div className="flex-1 px-4 relative">
              <div className="w-full h-full rounded-3xl overflow-hidden shadow-2xl relative">
                <img src="https://modao.cc/agent-py/media/generated_images/2026-06-02/bc236e7e26234be29147771de3bc436f.jpg#desc=AI%20Try-On%20Result" alt="Result" className="w-full h-full object-cover" />
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4">
                  <button className="px-6 py-2 bg-white/80 backdrop-blur-md rounded-full flex items-center gap-2 text-sm font-bold shadow-lg">对比原图</button>
                </div>
              </div>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4 pb-safe">
              <button onClick={() => setView('adjust')} className="flex items-center justify-center gap-2 py-4 border-2 border-[#FF6B6B] text-[#FF6B6B] font-bold rounded-2xl active:scale-95 transition-transform">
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

  return <div className="h-full bg-[#F8F9FA]">{renderContent()}</div>;
};
