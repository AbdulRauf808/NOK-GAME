import {Bell, Plus, ArrowDownToLine, User, Lock, Video, Shield, FileText} from 'lucide-react';
import {Button} from '@/components/ui/button';

export function WalletHeader() {
  return (
    <div className="bg-primary pt-6 pb-40 px-4 rounded-b-[3rem] shadow-lg relative">
      {/* Top Brand Bar */}
      <div className="flex flex-col items-center">
        <div className="h-12 w-12 bg-white rounded-xl flex items-center justify-center shadow-2xl mb-4 animate-in zoom-in-50 duration-500 rotate-3 hover:rotate-0 transition-transform">
          <span className="text-primary font-black text-xl tracking-tighter">NOK</span>
        </div>
        
        <div className="w-full flex justify-between items-center px-2 mb-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-white/20 flex items-center justify-center text-white backdrop-blur-md border border-white/20 shadow-inner">
              <User className="h-6 w-6" />
            </div>
            <div>
              <p className="text-primary-foreground/70 text-[10px] font-semibold uppercase tracking-wider">Welcome back,</p>
              <h1 className="text-primary-foreground text-xl font-black leading-tight tracking-tight">John Miller</h1>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10 rounded-2xl h-10 w-10 border border-white/10">
              <Bell className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Enhanced Trust Strip - Single Row with Animations */}
        <div className="w-full px-1 pt-6 border-t border-white/20">
          <div className="flex items-center justify-between gap-1 overflow-x-auto no-scrollbar py-2">
            <div className="flex flex-col items-center gap-2 text-white min-w-[70px] group">
              <div className="h-9 w-9 rounded-xl bg-white/30 flex items-center justify-center border border-white/40 shadow-sm backdrop-blur-md transition-transform group-hover:scale-110">
                <Lock className="h-4 w-4 animate-pulse" />
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[8px] font-black uppercase tracking-[0.1em]">Secure</span>
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-2 text-white min-w-[70px] group">
              <div className="h-9 w-9 rounded-xl bg-white/30 flex items-center justify-center border border-white/40 shadow-sm backdrop-blur-md transition-transform group-hover:scale-110 relative">
                <Video className="h-4 w-4 text-red-400 fill-red-400/20" />
                <div className="absolute top-1 right-1 h-1.5 w-1.5 bg-red-500 rounded-full animate-ping" />
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[8px] font-black uppercase tracking-[0.1em]">Live</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2 text-white min-w-[70px] group">
              <div className="h-9 w-9 rounded-xl bg-white/30 flex items-center justify-center border border-white/40 shadow-sm backdrop-blur-md transition-transform group-hover:scale-110">
                <Shield className="h-4 w-4 animate-bounce duration-[2000ms]" />
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[8px] font-black uppercase tracking-[0.1em]">KYC</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2 text-white min-w-[70px] group">
              <div className="h-9 w-9 rounded-xl bg-white/30 flex items-center justify-center border border-white/40 shadow-sm backdrop-blur-md transition-transform group-hover:scale-110">
                <FileText className="h-4 w-4" />
              </div>
              <div className="flex flex-col items-center">
                <span className="text-[8px] font-black uppercase tracking-[0.1em]">Licensed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Balance Card */}
      <div className="absolute -bottom-12 left-4 right-4 bg-white rounded-3xl shadow-2xl p-6 flex flex-col gap-6 border border-border/50 z-10">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-[0.15em] mb-1">Available Balance</p>
            <h2 className="text-3xl font-black text-foreground tracking-tight">$124.50</h2>
          </div>
          <div className="h-12 w-12 bg-primary/5 rounded-2xl flex items-center justify-center border border-primary/10 shadow-sm">
            <span className="text-primary font-black text-xs">USD</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button className="w-full bg-primary hover:bg-primary/90 flex gap-2 rounded-2xl h-12 font-bold shadow-lg shadow-primary/20 text-sm transition-all active:scale-95">
            <Plus className="h-4 w-4" />
            Add Money
          </Button>
          <Button variant="outline" className="w-full flex gap-2 rounded-2xl h-12 border-primary/20 text-primary font-bold text-sm transition-all active:scale-95">
            <ArrowDownToLine className="h-4 w-4" />
            Withdraw
          </Button>
        </div>
      </div>
    </div>
  );
}
