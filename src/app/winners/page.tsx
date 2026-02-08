import { BottomNav } from "@/components/layout/BottomNav";
import { DrawArchive } from "@/components/lottery/DrawArchive";
import { Trophy, ShieldCheck, Search, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WinnersPage() {
  return (
    <main className="min-h-screen bg-background p-4 pb-24">
      <div className="flex items-center justify-between pt-4 mb-6 px-1">
        <h1 className="text-2xl font-bold">Winners Archive</h1>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Search className="h-5 w-5" />
        </Button>
      </div>

      <div className="bg-accent p-6 rounded-[2rem] text-white shadow-xl mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Trophy className="h-32 w-32" />
        </div>
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="h-5 w-5" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">100% Transparent</span>
        </div>
        <h2 className="text-2xl font-black mb-2">Over $2M in Prizes Paid Out</h2>
        <p className="text-white/80 text-xs font-medium max-w-[80%]">
          Every draw is live-streamed and cryptographically verified for absolute fairness.
        </p>
      </div>

      <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-4 mb-8 flex items-start gap-3">
        <ShieldAlert className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
        <p className="text-xs font-bold text-destructive leading-tight">
          NOK will never contact you for additional payments to release a prize.
        </p>
      </div>

      <div className="space-y-6">
        <DrawArchive />
        
        <div className="py-8 text-center space-y-4">
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Showing last 30 days of draws</p>
          <Button variant="ghost" className="text-primary font-bold uppercase text-[10px] tracking-widest">
            Load More History
          </Button>
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
