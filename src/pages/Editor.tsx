import React, { useState } from 'react';
import { MousePointer2, Undo2, Trash2, ZoomIn, Save, Truck, Info, LayoutGrid } from 'lucide-react';
import { motion } from 'motion/react';
import { COLORS } from '../constants';
import { cn } from '../lib/utils';

export default function Editor() {
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [grid, setGrid] = useState<string[]>(Array(144).fill(''));
  const beadCount = grid.filter(c => c !== '').length;

  const handleHoleClick = (index: number) => {
    const newGrid = [...grid];
    newGrid[index] = newGrid[index] === selectedColor.hex ? '' : selectedColor.hex;
    setGrid(newGrid);
  };

  return (
    <div className="relative flex flex-col h-[calc(100vh-160px)] overflow-hidden wooden-texture p-4">
      {/* Floating Tool Sidebar */}
      <aside className="absolute left-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-4">
        <div className="bg-white/70 backdrop-blur-md p-3 rounded-xl shadow-lg border border-white/50 flex flex-col gap-4">
          <button className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#a8275a] text-white shadow-lg transition-transform hover:scale-105 active:scale-95">
            <MousePointer2 className="w-6 h-6 fill-current" />
          </button>
          <button className="w-12 h-12 flex items-center justify-center rounded-lg bg-white text-[#595c5e] hover:bg-[#dfe3e6] transition-colors active:scale-95">
            <Undo2 className="w-6 h-6" />
          </button>
          <button 
            onClick={() => setGrid(Array(144).fill(''))}
            className="w-12 h-12 flex items-center justify-center rounded-lg bg-white text-[#595c5e] hover:bg-[#dfe3e6] transition-colors active:scale-95"
          >
            <Trash2 className="w-6 h-6" />
          </button>
          <div className="h-px bg-[#abadaf]/30 mx-2" />
          <button className="w-12 h-12 flex items-center justify-center rounded-lg bg-white text-[#595c5e] hover:bg-[#dfe3e6] transition-colors active:scale-95">
            <ZoomIn className="w-6 h-6" />
          </button>
        </div>
      </aside>

      {/* Project Stats Overlay */}
      <div className="absolute top-6 right-6 z-40">
        <div className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-2xl shadow-sm border border-white/40">
          <p className="text-[10px] text-[#006761] font-bold uppercase tracking-widest mb-1">当前进度</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black font-headline text-[#2c2f31]">{beadCount}</span>
            <span className="text-[#595c5e]/60 font-medium">/ 1024 颗</span>
          </div>
          <div className="w-32 h-1.5 bg-[#dfe3e6] rounded-full mt-2 overflow-hidden">
            <motion.div 
              className="h-full bg-[#a8275a] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(beadCount / 1024) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Simulation Pegboard */}
      <div className="flex-1 flex items-center justify-center">
        <div className="relative group">
          <div className="absolute inset-0 bg-black/5 translate-y-4 blur-xl rounded-xl" />
          <div className="relative bg-white p-8 rounded-xl shadow-2xl border-b-8 border-[#d9dde0] max-w-full overflow-auto">
            <div className="grid grid-cols-12 gap-3 p-4 bg-[#fcfcfc] rounded-lg">
              {grid.map((color, i) => (
                <button 
                  key={i}
                  onClick={() => handleHoleClick(i)}
                  className="w-6 h-6 rounded-full flex items-center justify-center bg-[#f0f0f0] shadow-[inset_1px_1px_3px_rgba(0,0,0,0.1),1px_1px_1px_rgba(255,255,255,0.8)] transition-transform active:scale-90"
                >
                  {color && (
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5 rounded-full shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.2),inset_2px_2px_4px_rgba(255,255,255,0.5),0_4px_6px_rgba(0,0,0,0.1)]"
                      style={{ backgroundColor: color }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            <span className="bg-[#2c2f31]/80 text-white px-4 py-2 rounded-full text-xs font-bold backdrop-blur-sm">点击凹槽放置豆子</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="absolute bottom-32 right-8 flex flex-col gap-4">
        <button className="bg-white text-[#a8275a] px-8 py-4 rounded-xl font-bold shadow-md hover:bg-[#dfe3e6] transition-all active:scale-95 flex items-center gap-3">
          <Save className="w-5 h-5" />
          保存草稿
        </button>
        <button className="bg-gradient-to-br from-[#a8275a] to-[#f16092] text-white px-8 py-4 rounded-xl font-bold shadow-xl hover:shadow-[#a8275a]/30 transition-all active:scale-95 flex items-center gap-3">
          <Truck className="w-5 h-5 fill-current" />
          完成创作并打印邮寄
        </button>
      </div>

      {/* Bead Tray */}
      <section className="absolute bottom-0 left-0 w-full bg-[#eef1f3] px-8 pt-6 pb-24 rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.05)] border-t border-white/50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="text-sm font-bold text-[#595c5e] flex items-center gap-2">
              <LayoutGrid className="w-4 h-4 text-[#a8275a]" />
              材料收纳盒
            </h2>
            <button className="text-[#a8275a] text-xs font-bold hover:underline">查看全部颜色</button>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar bg-white/40 p-4 rounded-2xl backdrop-blur-sm border border-white/30">
            {COLORS.map((color) => (
              <button 
                key={color.id}
                onClick={() => setSelectedColor(color)}
                className="flex flex-col items-center gap-2 group shrink-0"
              >
                <div 
                  className={cn(
                    "w-12 h-12 rounded-full shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.2),inset_2px_2px_4px_rgba(255,255,255,0.5),0_4px_6px_rgba(0,0,0,0.1)] transition-all",
                    selectedColor.id === color.id ? "ring-4 ring-[#ff709f] ring-offset-2 scale-110" : "hover:scale-110"
                  )}
                  style={{ backgroundColor: color.hex }}
                />
                <span className={cn(
                  "text-[10px] font-bold",
                  selectedColor.id === color.id ? "text-[#a8275a]" : "text-[#595c5e]"
                )}>
                  {color.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
