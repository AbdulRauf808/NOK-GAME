"use client"

import { useEffect, useState } from "react"
import { Users, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

const activities = [
  "Sarah just bought 5 tickets for Sport Bike",
  "Michael entered the Luxury Sedan draw",
  "David just topped up his wallet by $50",
  "Emma purchased 2 tickets for Gaming Laptop",
  "James just won $5 in a mini-game",
  "Chris entered the iPhone 15 Pro Max draw",
];

export function LiveActivityFeed() {
  const [index, setIndex] = useState(0);
  const [isAnimate, setIsAnimate] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimate(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % activities.length);
        setIsAnimate(true);
      }, 500);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-4 px-5 py-4 bg-white border border-primary/10 rounded-[2rem] shadow-md relative overflow-hidden">
      {/* Live Indicator */}
      <div className="absolute top-0 right-0 p-3">
        <div className="flex items-center gap-1.5 bg-primary/5 px-2 py-1 rounded-full border border-primary/10">
          <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          <span className="text-[8px] font-black text-primary uppercase tracking-tighter">Live</span>
        </div>
      </div>

      <div className="flex -space-x-2.5">
        <div className="h-10 w-10 rounded-2xl bg-primary/10 flex items-center justify-center border-2 border-white shadow-sm transition-transform hover:scale-110">
          <Zap className="h-5 w-5 text-primary fill-primary/20" />
        </div>
        <div className="h-10 w-10 rounded-2xl bg-accent/10 flex items-center justify-center border-2 border-white shadow-sm transition-transform hover:scale-110">
          <Users className="h-5 w-5 text-accent fill-accent/20" />
        </div>
      </div>

      <div className="overflow-hidden h-6 flex-1 flex items-center">
        <p 
          className={cn(
            "text-sm font-bold text-foreground transition-all duration-500 transform",
            isAnimate ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
          )}
        >
          {activities[index].split(' ').map((word, i) => (
            <span key={i} className={i === 0 ? "text-primary" : ""}>
              {word}{' '}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
