"use client"

import { PlayCircle, ShieldCheck, Calendar, User, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

const pastDraws = [
  {
    id: "DRAW-1023",
    winner: "Emily S***",
    prize: "MacBook Pro M3",
    date: "Feb 25, 2025",
    time: "20:00 GMT",
  },
  {
    id: "DRAW-1022",
    winner: "Robert K***",
    prize: "$1,000 Cash Prize",
    date: "Feb 24, 2025",
    time: "18:30 GMT",
  },
  {
    id: "DRAW-1021",
    winner: "Jessica L***",
    prize: "iPad Air 5th Gen",
    date: "Feb 23, 2025",
    time: "19:15 GMT",
  },
];

export function DrawArchive() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-lg font-bold text-foreground">Verified Past Draws</h2>
        <div className="flex items-center gap-1.5 text-primary">
          <ShieldCheck className="h-4 w-4" />
          <span className="text-[10px] font-bold uppercase tracking-wider">Public Archive</span>
        </div>
      </div>

      <div className="space-y-3">
        {pastDraws.map((draw) => (
          <div 
            key={draw.id} 
            className="bg-white rounded-2xl p-5 border border-border/50 shadow-sm flex flex-col gap-4"
          >
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-bold text-muted-foreground bg-slate-50 px-2 py-0.5 rounded border">
                    #{draw.id}
                  </span>
                  <span className="text-[10px] text-primary font-bold uppercase tracking-widest flex items-center gap-1">
                    <div className="h-1 w-1 rounded-full bg-primary" />
                    Verified
                  </span>
                </div>
                <h3 className="text-base font-bold text-foreground">{draw.prize}</h3>
              </div>
              <div className="text-right">
                <div className="flex items-center justify-end gap-1.5 text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span className="text-[10px] font-medium">{draw.date}</span>
                </div>
                <p className="text-[9px] text-muted-foreground uppercase">{draw.time}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 py-3 border-y border-dashed">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/5 flex items-center justify-center">
                  <User className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-[9px] text-muted-foreground uppercase font-bold">Winner</p>
                  <p className="text-sm font-bold">{draw.winner}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-accent/5 flex items-center justify-center">
                  <Trophy className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <p className="text-[9px] text-muted-foreground uppercase font-bold">Status</p>
                  <p className="text-sm font-bold text-accent">Dispatched</p>
                </div>
              </div>
            </div>

            <Button 
              variant="outline" 
              className="w-full h-11 rounded-xl border-primary/20 text-primary font-bold flex gap-2 hover:bg-primary/5 transition-colors"
            >
              <PlayCircle className="h-5 w-5" />
              View Draw Recording
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
