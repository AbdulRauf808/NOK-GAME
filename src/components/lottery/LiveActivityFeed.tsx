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
    <div className="flex items-center gap-3 px-4 py-3 bg-secondary/50 border border-border/40 rounded-2xl shadow-sm">
      <div className="flex -space-x-2">
        <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center border-2 border-white shadow-sm">
          <Zap className="h-3.5 w-3.5 text-primary" />
        </div>
        <div className="h-6 w-6 rounded-full bg-accent/20 flex items-center justify-center border-2 border-white shadow-sm">
          <Users className="h-3.5 w-3.5 text-accent" />
        </div>
      </div>
      <div className="overflow-hidden h-5 flex-1 flex items-center">
        <p 
          className={cn(
            "text-xs font-bold text-muted-foreground uppercase tracking-tight transition-all duration-500 transform",
            isAnimate ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          )}
        >
          {activities[index]}
        </p>
      </div>
    </div>
  );
}
