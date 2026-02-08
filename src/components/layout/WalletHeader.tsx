import {Bell, Plus, ArrowDownToLine, User} from 'lucide-react';
import {Button} from '@/components/ui/button';

export function WalletHeader() {
  return (
    <div className="bg-primary pt-10 pb-24 px-4 rounded-b-[2.5rem] shadow-lg relative">
      {/* Top Brand Bar */}
      <div className="flex flex-col items-center mb-6">
        <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center shadow-xl mb-4 animate-in zoom-in-50 duration-500">
          <span className="text-primary font-black text-lg tracking-tighter">NOK</span>
        </div>
        
        <div className="w-full flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center text-white backdrop-blur-sm border border-white/10">
              <User className="h-5 w-5" />
            </div>
            <div>
              <p className="text-primary-foreground/70 text-xs font-medium">Good Morning,</p>
              <h1 className="text-primary-foreground text-lg font-bold leading-tight">Ahmad Khan</h1>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10 rounded-full h-10 w-10">
              <Bell className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Balance Card */}
      <div className="absolute -bottom-12 left-4 right-4 bg-white rounded-3xl shadow-2xl p-6 flex flex-col gap-5 border border-border/50">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-[0.15em] mb-1">Available Balance</p>
            <h2 className="text-3xl font-black text-foreground">$124.50</h2>
          </div>
          <div className="h-12 w-12 bg-primary/5 rounded-2xl flex items-center justify-center border border-primary/10">
            <span className="text-primary font-black text-sm">USD</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button className="w-full bg-primary hover:bg-primary/90 flex gap-2 rounded-2xl h-12 font-bold shadow-lg shadow-primary/20">
            <Plus className="h-5 w-5" />
            Add Money
          </Button>
          <Button variant="outline" className="w-full flex gap-2 rounded-2xl h-12 border-primary/20 text-primary font-bold">
            <ArrowDownToLine className="h-5 w-5" />
            Withdraw
          </Button>
        </div>
      </div>
    </div>
  );
}
