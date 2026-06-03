import React from 'react';
import { ArrowLeft, Sparkles, ThumbsUp, AlertTriangle, Coins } from 'lucide-react';
import { motion } from 'framer-motion';
import type { AIAnalysis } from '../types';
import type { AITip } from '../lib/mockData';

interface Props {
  analysis: AIAnalysis;
  tips: AITip;
  cost?: number;
  balance?: number;
  onBack: () => void;
  onContinue: () => void;
  buttonLabel?: string;
  className?: string;
  scrollableClass?: string;
}

export const AIAnalysisView: React.FC<Props> = ({
  analysis,
  tips,
  cost,
  balance,
  onBack,
  onContinue,
  buttonLabel = '继续搭配',
  className = 'fixed inset-0 z-50 flex flex-col bg-[#F8F9FA] pb-16',
  scrollableClass = 'flex-1 px-4 py-6 space-y-5 overflow-y-auto no-scrollbar',
}) => {
  return (
    <div className={className}>
      <header className="px-4 py-6 flex items-center bg-white shrink-0">
        <button onClick={onBack} className="p-2"><ArrowLeft /></button>
        <h2 className="text-xl font-bold flex-1 text-center mr-8">AI 智能分析</h2>
      </header>

      <div className={scrollableClass}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center"
        >
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#FF6B6B]/20 shadow-lg mx-auto">
              <img src={analysis.celebrityAvatar} alt={analysis.celebrityName} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-10 h-10 bg-gradient-to-br from-[#FF6B6B] to-[#FFD93D] rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md">
              {analysis.similarity}%
            </div>
          </div>
          <h3 className="text-lg font-bold text-[#2D3436]">
            与 <span className="text-[#FF6B6B]">{analysis.celebrityName}</span> 相似度 {analysis.similarity}%
          </h3>
          <p className="text-xs text-[#636E72] mt-2">AI 通过分析您的面部特征得出的相似度评分</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100"
        >
          <h4 className="text-sm font-bold text-[#2D3436] mb-4 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-[#FF6B6B] rounded-full" />
            面部特征分析
          </h4>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-[#FFF9F9] rounded-2xl p-3 text-center">
              <div className="text-[10px] text-[#636E72]">脸型</div>
              <div className="text-sm font-bold text-[#2D3436] mt-1">{analysis.faceShape}</div>
            </div>
            <div className="bg-[#FFF9F9] rounded-2xl p-3 text-center">
              <div className="text-[10px] text-[#636E72]">肤色</div>
              <div className="text-sm font-bold text-[#2D3436] mt-1">{analysis.skinTone}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.features.map((f) => (
              <span key={f} className="px-3 py-1.5 bg-gray-50 text-[#2D3436] text-xs rounded-full border border-gray-100 font-medium">
                {f}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100"
        >
          <h4 className="text-sm font-bold text-[#2D3436] mb-4 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-[#FFD93D] rounded-full" />
            AI 推荐风格
          </h4>
          <div className="flex flex-wrap gap-2">
            {analysis.recommendedStyles.map((s) => (
              <span key={s} className="px-4 py-2 bg-gradient-to-r from-[#FFF9F9] to-[#FFFCF0] text-[#FF6B6B] text-xs font-bold rounded-full border border-[#FF6B6B]/20">
                {s}
              </span>
            ))}
          </div>
        </motion.div>

        {/* AI 小贴士 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100"
        >
          <h4 className="text-sm font-bold text-[#2D3436] mb-4 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-[#FFD93D] rounded-full" />
            AI 小贴士
          </h4>

          {/* 建议 */}
          <div className="mb-4">
            <div className="flex items-center gap-1.5 mb-2">
              <ThumbsUp size={14} className="text-green-500" />
              <span className="text-xs font-bold text-green-600">建议</span>
            </div>
            <div className="space-y-1.5 pl-5">
              {tips.dos.map((tip, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="w-1 h-1 bg-green-400 rounded-full mt-1.5 shrink-0" />
                  <span className="text-[11px] text-[#2D3436] leading-relaxed">{tip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 避雷 */}
          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <AlertTriangle size={14} className="text-red-400" />
              <span className="text-xs font-bold text-red-500">避雷</span>
            </div>
            <div className="space-y-1.5 pl-5">
              {tips.donts.map((tip, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="w-1 h-1 bg-red-400 rounded-full mt-1.5 shrink-0" />
                  <span className="text-[11px] text-[#2D3436] leading-relaxed">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="p-6 bg-white border-t border-gray-100 pb-safe shrink-0">
        {cost !== undefined && balance !== undefined && (
          <div className="flex items-center justify-center gap-2 mb-2">
            <Coins size={14} className="text-[#FFD93D]" />
            <span className="text-xs text-[#636E72]">
              生成将消耗 <span className="text-[#FF6B6B] font-bold">{cost} 光合豆</span>
            </span>
            <span className="text-[10px] text-gray-400">· 余额 {balance.toLocaleString()}</span>
          </div>
        )}
        <button
          onClick={onContinue}
          className="w-full py-4 bg-gradient-to-r from-[#FF6B6B] to-[#FF8E8E] text-white font-bold rounded-2xl shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <Sparkles size={20} />
          {buttonLabel}
        </button>
      </div>
    </div>
  );
};
