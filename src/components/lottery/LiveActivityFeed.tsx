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
    <div className="flex items-center gap-2 px-3 py-2 bg-secondary/50 border border-border/30 rounded-2xl">
      <div className="flex -space-x-1.5">
        <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center border border-white">
          <Zap className="h-3 w-3 text-primary" />
        </div>
        <div className="h-5 w-5 rounded-full bg-accent/20 flex items-center justify-center border border-white">
          <Users className="h-3 w-3 text-accent" />
        </div>
      </div>
      <div className="overflow-hidden h-4 flex-1">
        <p 
          className={cn(
            "text-[10px] font-bold text-muted-foreground uppercase tracking-tight transition-all duration-500 transform",
            isAnimate ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          )}
        >
          {activities[index]}
        </p>
      </div>
    </div>
  );
}
