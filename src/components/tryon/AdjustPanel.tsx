import React from 'react';
import { ArrowLeft, Sparkles, Check, Shirt, Footprints, Layers, Palette, Coins } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import {
  TOP_STYLES, TOP_COLORS,
  PANTS_STYLES, PANTS_COLORS,
  SHOE_STYLES, SHOE_COLORS,
  PRESET_MAKEUPS,
} from '../../lib/mockData';
import type { AdjustmentOption, AdjustmentColor, PresetMakeup } from '../../types';

interface Props {
  onBack: () => void;
  onGenerate: () => void;
  cost: number;
  balance: number;
  selectedTop: AdjustmentOption;
  setSelectedTop: (v: AdjustmentOption) => void;
  selectedTopColor: AdjustmentColor;
  setSelectedTopColor: (v: AdjustmentColor) => void;
  selectedPants: AdjustmentOption;
  setSelectedPants: (v: AdjustmentOption) => void;
  selectedPantsColor: AdjustmentColor;
  setSelectedPantsColor: (v: AdjustmentColor) => void;
  selectedShoes: AdjustmentOption;
  setSelectedShoes: (v: AdjustmentOption) => void;
  selectedShoesColor: AdjustmentColor;
  setSelectedShoesColor: (v: AdjustmentColor) => void;
  selectedMakeup: PresetMakeup;
  setSelectedMakeup: (v: PresetMakeup) => void;
}

function OptionGroup({
  icon,
  iconBg,
  iconColor,
  title,
  subtitle,
  options,
  selected,
  onSelect,
  activeBorder,
  activeBg,
  activeText,
}: {
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  title: string;
  subtitle: string;
  options: AdjustmentOption[];
  selected: AdjustmentOption;
  onSelect: (v: AdjustmentOption) => void;
  activeBorder: string;
  activeBg: string;
  activeText: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <div className={`p-2 ${iconBg} rounded-xl`}>
          {icon}
        </div>
        <div>
          <h3 className="font-bold text-sm">{title}</h3>
          <p className="text-[10px] text-gray-400">{subtitle}</p>
        </div>
      </div>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 mb-4">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => onSelect(opt)}
            className={cn(
              "shrink-0 w-20 flex flex-col items-center gap-2 p-1 rounded-2xl border-2 transition-all",
              selected.id === opt.id ? activeBorder + ' ' + activeBg : "border-transparent"
            )}
          >
            <div className="w-full aspect-square rounded-xl overflow-hidden bg-gray-100">
              <img src={opt.image} alt={opt.name} className="w-full h-full object-cover" />
            </div>
            <span className={cn("text-[10px] font-medium truncate w-full text-center", selected.id === opt.id ? activeText : "text-gray-500")}>
              {opt.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function ColorGroup({
  colors,
  selected,
  onSelect,
  activeBorder,
}: {
  colors: AdjustmentColor[];
  selected: AdjustmentColor;
  onSelect: (v: AdjustmentColor) => void;
  activeBorder: string;
}) {
  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
      {colors.map((c) => (
        <button
          key={c.id}
          onClick={() => onSelect(c)}
          className={cn(
            "shrink-0 w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center",
            selected.id === c.id ? activeBorder + " scale-110 shadow-md" : "border-gray-100"
          )}
          style={{ backgroundColor: c.value }}
        >
          {selected.id === c.id && (
            <Check size={14} className={cn(c.value === '#FFFFFF' || c.value === '#F5F5DC' || c.value === '#F0E68C' ? "text-black" : "text-white")} />
          )}
        </button>
      ))}
    </div>
  );
}

function MakeupGroup({
  selected,
  onSelect,
}: {
  selected: PresetMakeup;
  onSelect: (v: PresetMakeup) => void;
}) {
  return (
    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
      {PRESET_MAKEUPS.map((makeup) => (
        <button
          key={makeup.id}
          onClick={() => onSelect(makeup)}
          className={cn(
            "shrink-0 w-20 flex flex-col items-center gap-2 p-1 rounded-2xl border-2 transition-all",
            selected.id === makeup.id ? "border-[#E84393] bg-[#FFF0F5]" : "border-transparent"
          )}
        >
          <div className="w-full aspect-square rounded-xl overflow-hidden bg-gray-100 relative">
            <img src={makeup.image} alt={makeup.name} className="w-full h-full object-cover" />
            {makeup.isAI && (
              <div className="absolute top-0.5 left-0.5 px-1 py-0.5 bg-gradient-to-r from-[#FF6B6B] to-[#FFD93D] text-white text-[8px] font-bold rounded-md">
                AI
              </div>
            )}
          </div>
          <span className={cn("text-[10px] font-medium truncate w-full text-center", selected.id === makeup.id ? "text-[#E84393] font-bold" : "text-gray-500")}>
            {makeup.name}
          </span>
        </button>
      ))}
    </div>
  );
}

export const AdjustPanel: React.FC<Props> = ({
  onBack,
  onGenerate,
  cost,
  balance,
  selectedTop, setSelectedTop,
  selectedTopColor, setSelectedTopColor,
  selectedPants, setSelectedPants,
  selectedPantsColor, setSelectedPantsColor,
  selectedShoes, setSelectedShoes,
  selectedShoesColor, setSelectedShoesColor,
  selectedMakeup, setSelectedMakeup,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#F8F9FA]">
      <header className="px-4 py-6 flex items-center bg-white border-b border-gray-50 shrink-0">
        <button onClick={onBack} className="p-2"><ArrowLeft /></button>
        <h2 className="text-xl font-bold flex-1 text-center mr-8">服装微调</h2>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 no-scrollbar">
        {/* Top */}
        <section className="bg-white p-4 rounded-3xl shadow-sm border border-gray-50">
          <OptionGroup
            icon={<Shirt className={cn("text-[#FF6B6B]")} size={18} />}
            iconBg="bg-[#FF6B6B]/10"
            iconColor="text-[#FF6B6B]"
            title="上衣款式与颜色"
            subtitle={`${selectedTop.name} · ${selectedTopColor.name}`}
            options={TOP_STYLES}
            selected={selectedTop}
            onSelect={setSelectedTop}
            activeBorder="border-[#FF6B6B]"
            activeBg="bg-[#FFF9F9]"
            activeText="text-[#FF6B6B]"
          />
          <ColorGroup
            colors={TOP_COLORS}
            selected={selectedTopColor}
            onSelect={setSelectedTopColor}
            activeBorder="border-[#FF6B6B]"
          />
        </section>

        {/* Pants */}
        <section className="bg-white p-4 rounded-3xl shadow-sm border border-gray-50">
          <OptionGroup
            icon={<Layers className="text-[#FFD93D]" size={18} />}
            iconBg="bg-[#FFD93D]/10"
            iconColor="text-[#FFD93D]"
            title="裤子款式与颜色"
            subtitle={`${selectedPants.name} · ${selectedPantsColor.name}`}
            options={PANTS_STYLES}
            selected={selectedPants}
            onSelect={setSelectedPants}
            activeBorder="border-[#FFD93D]"
            activeBg="bg-[#FFFCF0]"
            activeText="text-[#FFD93D] font-bold"
          />
          <ColorGroup
            colors={PANTS_COLORS}
            selected={selectedPantsColor}
            onSelect={setSelectedPantsColor}
            activeBorder="border-[#FFD93D]"
          />
        </section>

        {/* Shoes */}
        <section className="bg-white p-4 rounded-3xl shadow-sm border border-gray-50">
          <OptionGroup
            icon={<Footprints className="text-[#4834D4]" size={18} />}
            iconBg="bg-[#4834D4]/10"
            iconColor="text-[#4834D4]"
            title="鞋子款式与颜色"
            subtitle={`${selectedShoes.name} · ${selectedShoesColor.name}`}
            options={SHOE_STYLES}
            selected={selectedShoes}
            onSelect={setSelectedShoes}
            activeBorder="border-[#4834D4]"
            activeBg="bg-[#F0F0FF]"
            activeText="text-[#4834D4] font-bold"
          />
          <ColorGroup
            colors={SHOE_COLORS}
            selected={selectedShoesColor}
            onSelect={setSelectedShoesColor}
            activeBorder="border-[#4834D4]"
          />
        </section>

        {/* Preset Makeup */}
        <section className="bg-white p-4 rounded-3xl shadow-sm border border-gray-50">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-[#E84393]/10 rounded-xl">
              <Palette className="text-[#E84393]" size={18} />
            </div>
            <div>
              <h3 className="font-bold text-sm">预设妆容</h3>
              <p className="text-[10px] text-gray-400">{selectedMakeup.name} · {selectedMakeup.style}</p>
            </div>
          </div>
          <MakeupGroup selected={selectedMakeup} onSelect={setSelectedMakeup} />
        </section>
      </div>

      <div className="p-6 bg-white border-t border-gray-100 pb-safe shrink-0">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Coins size={14} className="text-[#FFD93D]" />
          <span className="text-xs text-[#636E72]">
            本次消耗 <span className="text-[#FF6B6B] font-bold">{cost} 光合豆</span>
          </span>
          <span className="text-[10px] text-gray-400">· 余额 {balance.toLocaleString()}</span>
        </div>
        <button
          onClick={onGenerate}
          className="w-full py-4 bg-gradient-to-r from-[#FF6B6B] to-[#FFD93D] text-white font-bold rounded-2xl shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          <Sparkles size={20} />
          开始生成
        </button>
      </div>
    </div>
  );
};
