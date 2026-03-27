import React from 'react';
import { Search, Heart, ChevronRight, Plus, PawPrint, Sparkles, Home, Grid3X3, MoreHorizontal } from 'lucide-react';
import { MOCK_ARTWORKS } from '../constants';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Discover() {
  return (
    <div className="px-6 space-y-8 max-w-2xl mx-auto pb-32">
      {/* Search Bar */}
      <section className="mt-4">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-[#747779]" />
          </div>
          <input 
            className="block w-full pl-12 pr-4 py-4 bg-[#d9dde0] border-none rounded-xl focus:ring-2 focus:ring-[#a8275a]/20 transition-all text-[#2c2f31] placeholder:text-[#abadaf] font-medium" 
            placeholder="搜索作品或创作者..." 
            type="text"
          />
        </div>
      </section>

      {/* Weekly Challenge Banner */}
      <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#a8275a] to-[#f16092] p-6 text-white shadow-lg">
        <div className="absolute -right-8 -top-8 w-32 h-32 bg-[#7cf6ec]/20 rounded-full blur-2xl" />
        <div className="relative z-10 flex flex-col items-start gap-4">
          <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">每周挑战</div>
          <div className="space-y-1">
            <h2 className="font-headline text-2xl font-extrabold leading-tight">像素宠物派对 🐾</h2>
            <p className="text-sm opacity-90 font-medium">创作一个拼豆宠物，赢取高级图纸包！</p>
          </div>
          <button className="bg-white text-[#a8275a] px-6 py-2 rounded-full font-bold text-sm shadow-sm active:scale-95 transition-transform">
            立即参加
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h3 className="font-headline text-lg font-bold">分类浏览</h3>
          <span className="text-xs font-bold text-[#006761] uppercase tracking-wider">查看全部</span>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-6 px-6 pb-2">
          {[
            { icon: <PawPrint />, label: '动物', color: 'bg-[#7cf6ec]' },
            { icon: <Sparkles />, label: '动漫', color: 'bg-[#dfe3e6]' },
            { icon: <Home />, label: '家居', color: 'bg-[#fee56c]' },
            { icon: <Grid3X3 />, label: '像素艺术', color: 'bg-[#dfe3e6]' },
            { icon: <MoreHorizontal />, label: '更多', color: 'bg-[#dfe3e6]' },
          ].map((cat, i) => (
            <button key={i} className="flex flex-col items-center gap-2 group shrink-0">
              <div className={`w-16 h-16 rounded-xl ${cat.color} flex items-center justify-center text-[#2c2f31] group-hover:scale-110 transition-transform shadow-sm`}>
                {cat.icon}
              </div>
              <span className="text-[11px] font-bold text-[#595c5e] uppercase tracking-tighter">{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Trending Projects */}
      <section className="space-y-6">
        <h3 className="font-headline text-lg font-bold">热门作品</h3>
        <div className="grid grid-cols-2 gap-4">
          {/* Large Card */}
          <Link to={`/artwork/${MOCK_ARTWORKS[0].id}`} className="col-span-2 relative group rounded-lg overflow-hidden bg-[#eef1f3]">
            <div className="aspect-[16/10] overflow-hidden">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src={MOCK_ARTWORKS[0].imageUrl} 
                alt={MOCK_ARTWORKS[0].title}
              />
            </div>
            <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-[#b41340] fill-current" />
              <span className="text-xs font-bold">{MOCK_ARTWORKS[0].likes}</span>
            </div>
            <div className="p-4 flex justify-between items-center">
              <div>
                <p className="font-bold text-sm">{MOCK_ARTWORKS[0].title}</p>
                <p className="text-[10px] text-[#595c5e] font-medium">by {MOCK_ARTWORKS[0].artist}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#a8275a]" />
            </div>
          </Link>

          {/* Smaller Grid Items */}
          {MOCK_ARTWORKS.slice(1).map((art) => (
            <Link key={art.id} to={`/artwork/${art.id}`} className="relative group rounded-lg overflow-hidden bg-[#eef1f3]">
              <div className="aspect-square">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src={art.imageUrl} 
                  alt={art.title}
                />
              </div>
              <div className="p-3">
                <p className="font-bold text-xs truncate">{art.title}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-[9px] text-[#595c5e] font-medium">{art.artist}</p>
                  <div className="flex items-center gap-1">
                    <Heart className="w-3 h-3 text-[#b41340] fill-current" />
                    <span className="text-[9px] font-bold">{art.likes}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}

          {/* Asymmetric "Tonal Layer" Card */}
          <div className="col-span-2 p-6 rounded-lg bg-[#7cf6ec]/10 border-2 border-dashed border-[#006761]/20 flex items-center justify-between">
            <div className="space-y-1">
              <h4 className="font-headline font-bold text-[#006761]">想看更多？</h4>
              <p className="text-xs text-[#005c57]/80">关注你最喜欢的像素艺术家</p>
            </div>
            <button className="bg-[#006761] text-[#befff8] px-5 py-2 rounded-full font-bold text-xs shadow-md">
              探索创作者
            </button>
          </div>
        </div>
      </section>

      {/* Floating Action Button */}
      <div className="fixed right-6 bottom-24 z-40">
        <button className="w-14 h-14 bg-gradient-to-tr from-[#a8275a] to-[#f16092] text-white rounded-full shadow-xl flex items-center justify-center hover:scale-110 active:scale-90 transition-all duration-300">
          <Plus className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
}
