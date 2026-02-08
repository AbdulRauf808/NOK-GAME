import {Bell, Plus, ArrowDownToLine, User, Lock, Video, Shield, FileText} from 'lucide-react';
import {Button} from '@/components/ui/button';

export function WalletHeader() {
  return (
    <div className="bg-primary pt-12 pb-40 px-4 rounded-b-[2.5rem] shadow-lg relative">
      {/* Top Brand Bar */}
      <div className="flex flex-col items-center mb-6">
        <div className="h-14 w-14 bg-white rounded-full flex items-center justify-center shadow-xl mb-6 animate-in zoom-in-50 duration-500">
          <span className="text-primary font-black text-xl tracking-tighter">NOK</span>
        </div>
        
        <div className="w-full flex justify-between items-center px-2 mb-8">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-white/20 flex items-center justify-center text-white backdrop-blur-sm border border-white/10">
              <User className="h-6 w-6" />
            </div>
            <div>
              <p className="text-primary-foreground/70 text-xs font-medium">Good Morning,</p>
              <h1 className="text-primary-foreground text-xl font-bold leading-tight">John Miller</h1>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10 rounded-full h-11 w-11">
              <Bell className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="w-full grid grid-cols-2 gap-y-3 px-2 pt-6 border-t border-white/10 sm:flex sm:justify-between sm:items-center">
          <div className="flex items-center gap-2 text-white/70">
            <Lock className="h-3 w-3" />
            <span className="text-[8px] font-black uppercase tracking-widest">Secure Payments</span>
          </div>
          <div className="flex items-center gap-2 text-white/70">
            <Video className="h-3 w-3" />
            <span className="text-[8px] font-black uppercase tracking-widest">Live Verified Draws</span>
          </div>
          <div className="flex items-center gap-2 text-white/70">
            <Shield className="h-3 w-3" />
            <span className="text-[8px] font-black uppercase tracking-widest">KYC Protected</span>
          </div>
          <div className="flex items-center gap-2 text-white/70">
            <FileText className="h-3 w-3" />
            <span className="text-[8px] font-black uppercase tracking-widest">Registered Platform</span>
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
          <div className="h-14 w-14 bg-primary/5 rounded-2xl flex items-center justify-center border border-primary/10">
            <span className="text-primary font-black text-sm">USD</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Button className="w-full bg-primary hover:bg-primary/90 flex gap-2 rounded-2xl h-14 font-bold shadow-lg shadow-primary/20 text-base">
            <Plus className="h-5 w-5" />
            Add Money
          </Button>
          <Button variant="outline" className="w-full flex gap-2 rounded-2xl h-14 border-primary/20 text-primary font-bold text-base">
            <ArrowDownToLine className="h-5 w-5" />
            Withdraw
          </Button>
        </div>
      </div>
    </div>
  );
}
