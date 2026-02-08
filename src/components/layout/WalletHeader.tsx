import {Bell, Plus, ArrowDownToLine} from 'lucide-react';
import {Button} from '@/components/ui/button';

export function WalletHeader() {
  return (
    <div className="bg-primary pt-12 pb-24 px-4 rounded-b-[2rem] shadow-lg relative">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center shadow-inner">
            <span className="text-primary font-black text-lg tracking-tighter">NOK</span>
          </div>
          <div>
            <p className="text-primary-foreground/80 text-sm">Hi, Ahmad Khan</p>
            <h1 className="text-primary-foreground text-xl font-bold leading-tight">Welcome Back</h1>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-white/10 rounded-full">
            <Bell className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="absolute -bottom-12 left-4 right-4 bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-4 border border-border/50">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider">Total Balance</p>
            <h2 className="text-2xl font-bold text-foreground">$124.50</h2>
          </div>
          <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-primary font-bold text-sm">USD</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button className="w-full bg-primary hover:bg-primary/90 flex gap-2 rounded-xl h-11">
            <Plus className="h-4 w-4" />
            Add Money
          </Button>
          <Button variant="outline" className="w-full flex gap-2 rounded-xl h-11 border-primary/20 text-primary">
            <ArrowDownToLine className="h-4 w-4" />
            Withdraw
          </Button>
        </div>
      </div>
    </div>
  );
}
