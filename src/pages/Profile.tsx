import React, { useState } from 'react';
import { Star, Edit, Brush, Heart, Mail, Plus, MoreHorizontal } from 'lucide-react';
import { MOCK_USER, MOCK_ARTWORKS } from '../constants';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('creations');

  return (
    <div className="max-w-5xl mx-auto px-6 pt-8 pb-32">
      {/* Profile Header Section */}
      <section className="relative mb-12">
        <div className="absolute inset-0 bead-texture pointer-events-none -z-10 opacity-10" />
        <div className="flex flex-col md:flex-row items-center md:items-end gap-8">
          <div className="relative">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden shadow-[0_20px_40px_rgba(44,47,49,0.06)] bg-white p-2 border-4 border-[#a8275a]/10">
              <img className="w-full h-full object-cover rounded-lg" src={MOCK_USER.avatar} alt={MOCK_USER.name} />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-[#006761] text-[#befff8] px-3 py-1 rounded-full text-xs font-bold tracking-widest flex items-center gap-1 shadow-lg">
              <Star className="w-3.5 h-3.5 fill-current" />
              LEVEL {MOCK_USER.level}
            </div>
          </div>
          <div className="flex-1 text-center md:text-left space-y-2">
            <span className="text-[#006761] font-bold text-[0.75rem] uppercase tracking-widest">Digital Craftsman</span>
            <h2 className="text-4xl md:text-5xl font-headline font-extrabold text-[#2c2f31] tracking-tight">{MOCK_USER.name}</h2>
            <p className="text-[#595c5e] max-w-md">{MOCK_USER.bio}</p>
            <div className="flex gap-6 pt-4 justify-center md:justify-start">
              <div className="text-center">
                <p className="font-headline font-bold text-xl">{MOCK_USER.creations}</p>
                <p className="text-xs text-[#595c5e] uppercase tracking-tighter">Creations</p>
              </div>
              <div className="text-center">
                <p className="font-headline font-bold text-xl">{MOCK_USER.followers}</p>
                <p className="text-xs text-[#595c5e] uppercase tracking-tighter">Followers</p>
              </div>
              <div className="text-center">
                <p className="font-headline font-bold text-xl">{MOCK_USER.favorites}</p>
                <p className="text-xs text-[#595c5e] uppercase tracking-tighter">Favorites</p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-auto">
            <button className="w-full md:w-auto bg-gradient-to-r from-[#a8275a] to-[#f16092] text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
              <Edit className="w-5 h-5" />
              Edit Profile
            </button>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="mb-8">
        <div className="flex p-1 bg-[#dfe3e6] rounded-xl w-fit">
          {[
            { id: 'creations', label: 'My Creations', icon: <Brush className="w-5 h-5" /> },
            { id: 'favorites', label: 'Favorites', icon: <Heart className="w-5 h-5" /> },
            { id: 'drafts', label: 'Drafts', icon: <Mail className="w-5 h-5" /> },
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "px-6 py-3 rounded-lg font-bold text-sm flex items-center gap-2 transition-all",
                activeTab === tab.id ? "bg-white text-[#a8275a] shadow-sm" : "text-[#595c5e] hover:bg-[#dfe3e6]"
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Project Grid */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Large Featured Card */}
        <div className="md:col-span-2 md:row-span-2 group cursor-pointer">
          <div className="bg-white rounded-lg p-4 h-full shadow-[0_20px_40px_rgba(44,47,49,0.06)] border border-[#abadaf]/10 transition-all hover:scale-[0.99]">
            <div className="aspect-square w-full rounded-lg overflow-hidden bg-[#eef1f3] mb-4 relative">
              <img className="w-full h-full object-cover" src={MOCK_ARTWORKS[0].imageUrl} alt={MOCK_ARTWORKS[0].title} />
              <div className="absolute top-4 left-4 bg-[#ff709f]/80 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold">LATEST PROJECT</div>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-headline font-bold text-xl">{MOCK_ARTWORKS[0].title}</h3>
                <p className="text-sm text-[#595c5e]">{MOCK_ARTWORKS[0].beadCount} beads • 4 hours work</p>
              </div>
              <div className="flex gap-2">
                <Heart className="w-5 h-5 text-[#a8275a] fill-current" />
                <span className="text-sm font-bold">{MOCK_ARTWORKS[0].likes}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Standard Cards */}
        {MOCK_ARTWORKS.slice(1).map((art) => (
          <div key={art.id} className="group cursor-pointer">
            <div className="bg-white rounded-lg p-3 shadow-[0_20px_40px_rgba(44,47,49,0.06)] border border-[#abadaf]/10 transition-all hover:scale-[0.99]">
              <div className="aspect-square w-full rounded-lg overflow-hidden bg-[#eef1f3] mb-3">
                <img className="w-full h-full object-cover" src={art.imageUrl} alt={art.title} />
              </div>
              <h3 className="font-bold text-sm truncate">{art.title}</h3>
              <div className="flex justify-between items-center mt-1">
                <p className={cn(
                  "text-[10px] uppercase font-bold tracking-widest",
                  art.status === 'Completed' ? "text-[#595c5e]" : "text-[#006761]"
                )}>
                  {art.status}
                </p>
                <MoreHorizontal className="w-4 h-4 text-[#abadaf]" />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-6 w-16 h-16 bg-[#a8275a] rounded-full flex items-center justify-center shadow-xl text-white group hover:scale-110 transition-transform z-40">
        <Plus className="w-8 h-8" />
      </button>
    </div>
  );
}
