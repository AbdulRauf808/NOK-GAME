"use client"

import { useEffect, useState } from "react"
import { Gift, Crown } from "lucide-react"

export function StatsCounter() {
  const [amount, setAmount] = useState(0);
  const [winners, setWinners] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 2000; // 2 seconds animation
    const targetAmount = 1248500;
    const targetWinners = 1284;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Ease out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      setAmount(Math.floor(easeProgress * targetAmount));
      setWinners(Math.floor(easeProgress * targetWinners));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, []);

  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Payouts Card */}
      <div className="bg-white p-4 rounded-[2rem] border border-primary/10 shadow-sm flex flex-col gap-1 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-2 opacity-5 -mr-2 -mt-2 group-hover:scale-110 transition-transform">
          <Gift className="h-12 w-12 text-primary" />
        </div>
        <div className="flex items-center gap-1.5 mb-1">
          <div className="h-6 w-6 rounded-lg bg-primary/10 flex items-center justify-center">
            <Gift className="h-3.5 w-3.5 text-primary" />
          </div>
          <p className="text-[9px] font-black text-primary uppercase tracking-tighter">Total Payouts</p>
        </div>
        <p className="text-xl font-black text-foreground tracking-tight">
          ${amount.toLocaleString()}
        </p>
        <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-tight">Given to Winners</p>
      </div>

      {/* Winners Card */}
      <div className="bg-white p-4 rounded-[2rem] border border-primary/10 shadow-sm flex flex-col gap-1 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-2 opacity-5 -mr-2 -mt-2 group-hover:scale-110 transition-transform">
          <Crown className="h-12 w-12 text-primary" />
        </div>
        <div className="flex items-center gap-1.5 mb-1">
          <div className="h-6 w-6 rounded-lg bg-primary/10 flex items-center justify-center">
            <Crown className="h-3.5 w-3.5 text-primary" />
          </div>
          <p className="text-[9px] font-black text-primary uppercase tracking-tighter">Community</p>
        </div>
        <p className="text-xl font-black text-foreground tracking-tight">
          {winners.toLocaleString()}
        </p>
        <p className="text-[9px] text-muted-foreground font-bold uppercase tracking-tight">Verified Winners</p>
      </div>
    </div>
  );
}
