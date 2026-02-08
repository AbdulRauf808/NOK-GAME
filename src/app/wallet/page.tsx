import { BottomNav } from "@/components/layout/BottomNav";
import { Plus, ArrowDownToLine, History, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const transactions = [
  { id: 1, type: 'Credit', amount: 50.00, date: 'Feb 24, 2025', desc: 'Wallet Topup' },
  { id: 2, type: 'Debit', amount: 5.00, date: 'Feb 23, 2025', desc: 'Ticket: Sport Bike Draw' },
  { id: 3, type: 'Debit', amount: 10.00, date: 'Feb 21, 2025', desc: 'Ticket: Gaming Laptop' },
  { id: 4, type: 'Credit', amount: 2.00, date: 'Feb 20, 2025', desc: 'Referral Bonus' },
];

export default function WalletPage() {
  return (
    <main className="min-h-screen bg-background p-4 pb-24">
      <h1 className="text-2xl font-bold pt-4 mb-6 px-1">My Wallet</h1>

      <div className="bg-gradient-to-br from-primary via-primary to-primary/80 animate-gradient-x p-6 rounded-[2.5rem] shadow-2xl text-primary-foreground mb-8 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
          <History className="h-32 w-32" />
        </div>
        <div className="relative z-10">
          <p className="text-primary-foreground/70 text-sm font-medium uppercase tracking-widest mb-1">Available Balance</p>
          <h2 className="text-4xl font-black mb-6 animate-in slide-in-from-left duration-500">$124.50</h2>
          
          <div className="grid grid-cols-2 gap-3">
            <Button className="bg-white text-primary hover:bg-white/90 rounded-2xl h-12 font-bold flex gap-2 shadow-xl active:scale-95 transition-all">
              <Plus className="h-5 w-5" />
              Add Cash
            </Button>
            <Button className="bg-white/20 backdrop-blur-md hover:bg-white/30 text-white rounded-2xl h-12 font-bold flex gap-2 border border-white/10 active:scale-95 transition-all">
              <ArrowDownToLine className="h-5 w-5" />
              Withdraw
            </Button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4 px-1">
        <h3 className="font-bold text-lg">Transactions</h3>
        <Button variant="ghost" size="icon">
          <Search className="h-5 w-5" />
        </Button>
      </div>

      <div className="space-y-3">
        {transactions.map((tx) => (
          <div key={tx.id} className="bg-white p-4 rounded-2xl border border-border/50 shadow-sm flex items-center justify-between transition-all hover:bg-slate-50">
            <div className="flex items-center gap-3">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${tx.type === 'Credit' ? 'bg-green-50 text-primary' : 'bg-red-50 text-red-500'}`}>
                {tx.type === 'Credit' ? <Plus className="h-5 w-5" /> : <ArrowDownToLine className="h-5 w-5" />}
              </div>
              <div>
                <p className="font-bold text-sm">{tx.desc}</p>
                <p className="text-[10px] text-muted-foreground font-medium uppercase">{tx.date}</p>
              </div>
            </div>
            <p className={`font-bold ${tx.type === 'Credit' ? 'text-primary' : 'text-foreground'}`}>
              {tx.type === 'Credit' ? '+' : '-'} ${tx.amount.toFixed(2)}
            </p>
          </div>
        ))}
      </div>

      <BottomNav />
    </main>
  );
}
