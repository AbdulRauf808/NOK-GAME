import { BottomNav } from "@/components/layout/BottomNav";
import { Plus, ArrowDownToLine, History, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const transactions = [
  { id: 1, type: 'Credit', amount: 5000, date: 'Feb 24, 2025', desc: 'Wallet Topup' },
  { id: 2, type: 'Debit', amount: 500, date: 'Feb 23, 2025', desc: 'Ticket: Sport Bike Draw' },
  { id: 3, type: 'Debit', amount: 250, date: 'Feb 21, 2025', desc: 'Ticket: Gaming Laptop' },
  { id: 4, type: 'Credit', amount: 100, date: 'Feb 20, 2025', desc: 'Referral Bonus' },
];

export default function WalletPage() {
  return (
    <main className="min-h-screen bg-background p-4 pb-24">
      <h1 className="text-2xl font-bold pt-4 mb-6 px-1">My Wallet</h1>

      <div className="bg-primary p-6 rounded-[2.5rem] shadow-xl text-primary-foreground mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <History className="h-32 w-32" />
        </div>
        <p className="text-primary-foreground/70 text-sm font-medium uppercase tracking-widest mb-1">Available Balance</p>
        <h2 className="text-4xl font-black mb-6">Rs. 12,450.00</h2>
        
        <div className="grid grid-cols-2 gap-3">
          <Button className="bg-white text-primary hover:bg-white/90 rounded-2xl h-12 font-bold flex gap-2">
            <Plus className="h-5 w-5" />
            Add Cash
          </Button>
          <Button className="bg-primary-foreground/20 hover:bg-primary-foreground/30 text-white rounded-2xl h-12 font-bold flex gap-2 border-0">
            <ArrowDownToLine className="h-5 w-5" />
            Withdraw
          </Button>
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
          <div key={tx.id} className="bg-white p-4 rounded-2xl border border-border/50 shadow-sm flex items-center justify-between">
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
              {tx.type === 'Credit' ? '+' : '-'} Rs. {tx.amount.toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <BottomNav />
    </main>
  );
}