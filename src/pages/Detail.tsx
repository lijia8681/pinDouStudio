import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Share2, Download, Truck, Package, Info } from 'lucide-react';
import { MOCK_ARTWORKS } from '../constants';
import { cn } from '../lib/utils';

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const artwork = MOCK_ARTWORKS.find(a => a.id === id) || MOCK_ARTWORKS[0];

  return (
    <div className="max-w-4xl mx-auto px-6 pb-32 pt-4">
      {/* Top Nav */}
      <nav className="flex justify-between items-center mb-6">
        <button 
          onClick={() => navigate(-1)}
          className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-[#d9dde0] transition-colors active:scale-95 duration-150"
        >
          <ArrowLeft className="w-6 h-6 text-[#2c2f31]" />
        </button>
        <div className="flex items-center gap-2">
          <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-[#d9dde0] transition-colors active:scale-95">
            <Heart className="w-6 h-6 text-[#2c2f31]" />
          </button>
          <button className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-[#d9dde0] transition-colors active:scale-95">
            <Share2 className="w-6 h-6 text-[#2c2f31]" />
          </button>
        </div>
      </nav>

      {/* Artwork Showcase Section */}
      <section className="relative mb-10">
        <div className="bg-[#eef1f3] rounded-xl p-6 md:p-12 flex justify-center items-center shadow-[0_20px_40px_rgba(44,47,49,0.06)] relative overflow-hidden">
          <div className="absolute inset-0 bead-texture opacity-30" />
          <div className="relative z-10 w-full aspect-square max-w-md bg-white rounded-lg shadow-2xl p-4 transform hover:rotate-1 transition-transform duration-500">
            <img 
              src={artwork.imageUrl} 
              alt={artwork.title} 
              className="w-full h-full object-cover rounded-md" 
            />
          </div>
          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-[#ff709f]/20 rounded-full blur-3xl" />
        </div>
      </section>

      {/* Product Details */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[#006761] font-bold text-[0.75rem] uppercase tracking-wider mb-2 block">精选原创设计</span>
            <h2 className="font-headline text-4xl font-black text-[#2c2f31] tracking-tight">{artwork.title} - {artwork.size} 规格</h2>
          </div>
          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full shadow-sm">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-[#d9dde0]">
              <img src={artwork.artistAvatar} alt={artwork.artist} className="w-full h-full object-cover" />
            </div>
            <span className="text-[#595c5e] font-medium">设计者: {artwork.artist}</span>
          </div>
        </div>
        <p className="text-[#595c5e] text-lg leading-relaxed max-w-2xl">
          {artwork.description}
        </p>

        {/* Material Statistics */}
        <div className="bg-[#eef1f3] rounded-lg p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-xl flex items-center gap-2">
              <Package className="w-6 h-6 text-[#006761]" />
              材料统计
            </h3>
            <span className="text-sm font-semibold text-[#595c5e]">共计 {artwork.beadCount} 颗豆子</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {artwork.materials.map((mat) => (
              <div key={mat.id} className="bg-white p-4 rounded-xl flex items-center gap-3">
                <div className="w-6 h-6 rounded-full shadow-inner" style={{ backgroundColor: mat.hex }} />
                <div>
                  <p className="text-[10px] text-[#595c5e] font-bold uppercase">{mat.name}</p>
                  <p className="font-black">{mat.count} 颗</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          <button className="flex items-center justify-center gap-3 px-8 py-5 rounded-xl border-2 border-[#a8275a]/10 text-[#a8275a] font-bold text-lg hover:bg-[#dfe3e6] transition-colors active:scale-[0.98]">
            <Download className="w-6 h-6" />
            保存图纸 (自行制作)
          </button>
          <div className="relative group">
            <button className="w-full flex items-center justify-center gap-3 px-8 py-5 rounded-xl bg-gradient-to-br from-[#a8275a] to-[#f16092] text-white font-bold text-lg shadow-xl shadow-[#a8275a]/20 hover:shadow-2xl transition-all active:scale-[0.98] relative overflow-hidden">
              <Truck className="w-6 h-6 fill-current" />
              定制打印并邮寄 (官方代制作)
            </button>
            <div className="absolute -top-3 -right-2 bg-[#006761] text-white text-[10px] font-black px-2 py-1 rounded-md shadow-lg transform rotate-6 group-hover:rotate-0 transition-transform">
              顺丰包邮
            </div>
          </div>
        </div>
      </section>

      {/* More Inspiration */}
      <section className="mt-16">
        <h3 className="font-headline text-2xl font-bold mb-8">更多灵感推荐</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {MOCK_ARTWORKS.filter(a => a.id !== id).map((art) => (
            <div 
              key={art.id} 
              onClick={() => navigate(`/artwork/${art.id}`)}
              className="bg-[#eef1f3] rounded-lg p-3 group cursor-pointer"
            >
              <div className="aspect-square bg-white rounded-md overflow-hidden mb-3">
                <img 
                  src={art.imageUrl} 
                  alt={art.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
              </div>
              <p className="font-bold text-sm px-1">{art.title}</p>
              <p className="text-xs text-[#595c5e] px-1">{art.size} 规格</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
