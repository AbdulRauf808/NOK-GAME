import {Bell, Plus, ArrowDownToLine, User, Lock, Video, Shield, FileText} from 'lucide-react';
import {Button} from '@/components/ui/button';

export function WalletHeader() {
  return (
    <div className="bg-primary pt-12 pb-48 px-4 rounded-b-[3rem] shadow-lg relative">
      {/* Top Brand Bar */}
      <div className="flex flex-col items-center mb-6">
        <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center shadow-2xl mb-8 animate-in zoom-in-50 duration-500 rotate-3 hover:rotate-0 transition-transform">
          <span className="text-primary font-black text-2xl tracking-tighter">NOK</span>
        </div>
        
        <div className="w-full flex justify-between items-center px-2 mb-10">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center text-white backdrop-blur-md border border-white/20 shadow-inner">
              <User className="h-7 w-7" />
            </div>
            <div>
              <p className="text-primary-foreground/70 text-xs font-semibold uppercase tracking-wider">Welcome back,</p>
              <h1 className="text-primary-foreground text-2xl font-black leading-tight tracking-tight">John Miller</h1>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10 rounded-2xl h-12 w-12 border border-white/10">
              <Bell className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Enhanced Trust Strip */}
        <div className="w-full px-2 pt-8 border-t border-white/20">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 text-white group">
              <div className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center border border-white/10 shadow-sm backdrop-blur-sm">
                <Lock className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.1em]">Secure</span>
                <span className="text-[8px] text-white/70 uppercase font-bold tracking-tighter">Payments</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3 text-white group">
              <div className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center border border-white/10 shadow-sm backdrop-blur-sm">
                <Video className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.1em]">Live</span>
                <span className="text-[8px] text-white/70 uppercase font-bold tracking-tighter">Verified Draws</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-white group">
              <div className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center border border-white/10 shadow-sm backdrop-blur-sm">
                <Shield className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.1em]">KYC</span>
                <span className="text-[8px] text-white/70 uppercase font-bold tracking-tighter">Protected</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-white group">
              <div className="h-9 w-9 rounded-xl bg-white/15 flex items-center justify-center border border-white/10 shadow-sm backdrop-blur-sm">
                <FileText className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.1em]">Registered</span>
                <span className="text-[8px] text-white/70 uppercase font-bold tracking-tighter">Platform</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Balance Card */}
      <div className="absolute -bottom-16 left-4 right-4 bg-white rounded-3xl shadow-2xl p-8 flex flex-col gap-8 border border-border/50 z-10">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-[0.15em] mb-1.5">Available Balance</p>
            <h2 className="text-4xl font-black text-foreground tracking-tight">$124.50</h2>
          </div>
          <div className="h-14 w-14 bg-primary/5 rounded-2xl flex items-center justify-center border border-primary/10 shadow-sm">
            <span className="text-primary font-black text-sm">USD</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button className="w-full bg-primary hover:bg-primary/90 flex gap-2 rounded-2xl h-14 font-bold shadow-lg shadow-primary/20 text-base transition-all active:scale-95">
            <Plus className="h-5 w-5" />
            Add Money
          </Button>
          <Button variant="outline" className="w-full flex gap-2 rounded-2xl h-14 border-primary/20 text-primary font-bold text-base transition-all active:scale-95">
            <ArrowDownToLine className="h-5 w-5" />
            Withdraw
          </Button>
        </div>
      </div>
    </div>
  );
}
