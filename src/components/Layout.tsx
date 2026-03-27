import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Compass, Palette, User, Grid } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function Layout() {
  const location = useLocation();
  const isEditor = location.pathname === '/create';

  return (
    <div className="min-h-screen bg-[#f5f7f9] text-[#2c2f31] flex flex-col font-body">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-[#f5f7f9]/80 backdrop-blur-xl px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-[#d9dde0] rounded-full transition-colors">
            <Grid className="w-6 h-6 text-[#a8275a]" />
          </button>
          <h1 className="font-headline font-black text-[#a8275a] text-2xl tracking-tight">
            拼豆工坊
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex bg-[#dfe3e6] px-4 py-2 rounded-full items-center gap-2">
            <div className="w-2 h-2 bg-[#006761] rounded-full animate-pulse" />
            <span className="text-[#595c5e] text-xs font-bold uppercase tracking-wider">仿真模式</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#d9dde0] overflow-hidden border-2 border-[#ff709f]">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw1Ihg9CutF1yoJiECBO0F9RpN-Ka43OMOKvJrvC7KZPwjX8djhvIdi77Vqcu-Z-SCGt154aM8o64XAbJzG40nH-KtXVUEwWz-3pOLF9lRbEGCVe4UtxaDRk0-ho8cdmMA8huf4T6pTfQRx6NO7QZNiQmxhzxGrDPmuPvOyr-7s276Tkg4OF-C56iqA5ppzCjTsNWFkbUuja8Pp8HJGcqp5Le1DdiC5o0TNn__V5y-xPFc_wrA7g2TCQ_MEqRLOdjUVSW3ARqyihr3" 
              alt="Avatar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-white/80 backdrop-blur-xl shadow-[0_-10px_40px_rgba(44,47,49,0.06)] rounded-t-[3rem]">
        <NavLink to="/" className={({ isActive }) => cn(
          "flex flex-col items-center justify-center px-6 py-2 transition-all duration-300",
          isActive ? "bg-[#ff709f]/20 text-[#a8275a] rounded-[2rem] scale-105" : "text-slate-500"
        )}>
          <Compass className={cn("w-6 h-6 mb-1", location.pathname === '/' && "fill-current")} />
          <span className="text-[12px] font-bold uppercase tracking-wider">发现</span>
        </NavLink>

        <NavLink to="/create" className={({ isActive }) => cn(
          "flex flex-col items-center justify-center px-6 py-2 transition-all duration-300",
          isActive ? "bg-[#ff709f]/20 text-[#a8275a] rounded-[2rem] scale-105" : "text-slate-500"
        )}>
          <Palette className={cn("w-6 h-6 mb-1", location.pathname === '/create' && "fill-current")} />
          <span className="text-[12px] font-bold uppercase tracking-wider">创作</span>
        </NavLink>

        <NavLink to="/profile" className={({ isActive }) => cn(
          "flex flex-col items-center justify-center px-6 py-2 transition-all duration-300",
          isActive ? "bg-[#ff709f]/20 text-[#a8275a] rounded-[2rem] scale-105" : "text-slate-500"
        )}>
          <User className={cn("w-6 h-6 mb-1", location.pathname === '/profile' && "fill-current")} />
          <span className="text-[12px] font-bold uppercase tracking-wider">我的</span>
        </NavLink>
      </nav>
    </div>
  );
}
