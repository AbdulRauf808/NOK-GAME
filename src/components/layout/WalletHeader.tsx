'use client';

import {Bell, Plus, ArrowDownToLine, User, Lock, Video, Shield, FileText} from 'lucide-react';
import {Button} from '@/components/ui/button';

export function WalletHeader() {
  return (
    <div className="bg-gradient-to-br from-primary via-primary to-primary/80 animate-gradient-x pt-6 pb-28 px-4 rounded-b-[3rem] shadow-lg relative">
      {/* Top Brand Bar */}
      <div className="flex flex-col items-center">
        {/* Designed Logo */}
        <div className="mb-4 animate-in zoom-in-50 duration-500 hover:scale-105 transition-transform flex flex-col items-center">
          <svg width="80" height="32" viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white mb-1">
            <path d="M10 35V5L30 35V5" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="55" cy="20" r="15" stroke="currentColor" strokeWidth="10"/>
            <path d="M80 5V35M80 20L95 5M80 20L95 35" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <p className="text-[10px] font-bold text-white/60 uppercase tracking-[0.4em]">No One Knows</p>
        </div>
        
        <div className="w-full flex justify-between items-center px-2 mb-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-white/20 flex items-center justify-center text-white backdrop-blur-md border border-white/20 shadow-inner">
              <User className="h-5 w-5" />
            </div>
            <div>
              <p className="text-primary-foreground/70 text-[9px] font-semibold uppercase tracking-wider">Welcome,</p>
              <h1 className="text-primary-foreground text-lg font-black leading-tight tracking-tight">John Miller</h1>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="bg-white text-primary hover:bg-white/90 rounded-2xl h-9 w-9 shadow-sm relative">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full border-2 border-white animate-pulse" />
            </Button>
          </div>
        </div>

        {/* Trust Strip - Unified Pills with Integrated Text */}
        <div className="w-full px-1 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-lg rounded-2xl px-4 py-2 border border-white/10 shadow-sm shrink-0">
              <Lock className="h-3 w-3 text-white" />
              <span className="text-[9px] font-black text-white uppercase tracking-widest">Secure Platform</span>
            </div>
            
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-lg rounded-2xl px-4 py-2 border border-white/10 shadow-sm shrink-0">
              <div className="relative">
                <Video className="h-3 w-3 text-red-400 fill-red-400/20" />
                <div className="absolute -top-1 -right-1 h-1.5 w-1.5 bg-red-500 rounded-full animate-ping" />
              </div>
              <span className="text-[9px] font-black text-white uppercase tracking-widest">Live Draws</span>
            </div>

            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-lg rounded-2xl px-4 py-2 border border-white/10 shadow-sm shrink-0">
              <Shield className="h-3 w-3 text-white" />
              <span className="text-[9px] font-black text-white uppercase tracking-widest">KYC Verified</span>
            </div>

            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-lg rounded-2xl px-4 py-2 border border-white/10 shadow-sm shrink-0">
              <FileText className="h-3 w-3 text-white" />
              <span className="text-[9px] font-black text-white uppercase tracking-widest">Legal compliant</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Balance Card with Glassmorphism */}
      <div className="absolute -bottom-10 left-4 right-4 bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-5 flex flex-col gap-4 border border-white/20 z-10 animate-float">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-muted-foreground text-[9px] font-bold uppercase tracking-[0.15em] mb-0.5">Available Balance</p>
            <h2 className="text-2xl font-black text-foreground tracking-tight">$124.50</h2>
          </div>
          <div className="h-10 w-10 bg-primary/5 rounded-xl flex items-center justify-center border border-primary/10 shadow-sm">
            <span className="text-primary font-black text-[10px]">USD</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button className="w-full bg-primary hover:bg-primary/90 flex gap-2 rounded-2xl h-10 font-bold shadow-lg shadow-primary/20 text-xs transition-all active:scale-95">
            <Plus className="h-3 w-3" />
            Add
          </Button>
          <Button variant="outline" className="w-full flex gap-2 rounded-2xl h-10 border-primary/20 text-primary font-bold text-xs transition-all active:scale-95 bg-white/50 backdrop-blur-sm">
            <ArrowDownToLine className="h-3 w-3" />
            Withdraw
          </Button>
        </div>
      </div>
    </div>
  );
}
