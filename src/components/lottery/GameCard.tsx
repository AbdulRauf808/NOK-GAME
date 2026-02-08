
"use client"

import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { PaymentSheet } from "./PaymentSheet"
import { useState, useEffect } from "react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Timer, Zap } from "lucide-react"

interface GameCardProps {
  id: string;
  title: string;
  price: number;
  progress: number;
  image: string;
  prizeId?: string;
}

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<string | null>(null);

  useEffect(() => {
    // Generate a pseudo-random countdown for the demo (5-12 minutes)
    let totalSeconds = Math.floor(Math.random() * 420) + 300;
    
    const interval = setInterval(() => {
      if (totalSeconds <= 0) {
        clearInterval(interval);
        return;
      }
      totalSeconds--;
      const mins = Math.floor(totalSeconds / 60);
      const secs = totalSeconds % 60;
      setTimeLeft(`${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!timeLeft) return <div className="h-4 w-12 bg-slate-100 animate-pulse rounded" />;

  return (
    <div className="flex items-center gap-1.5 text-destructive animate-pulse bg-destructive/5 px-2 py-1 rounded-md border border-destructive/10">
      <Timer className="h-3 w-3" />
      <span className="text-[10px] font-black tabular-nums">{timeLeft}</span>
    </div>
  );
}

export function GameCard({ id, title, price, progress, image, prizeId }: GameCardProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const remaining = 100 - progress;
  const hint = PlaceHolderImages.find(img => img.id === prizeId)?.imageHint || "prize";
  const isNearCompletion = progress >= 90;

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-border/50 shadow-sm flex flex-col h-full transition-all hover:shadow-md relative">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          data-ai-hint={hint}
        />
        <div className="absolute top-3 right-3 flex flex-col items-end gap-2">
          <div className="bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg flex items-center gap-1">
            <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            Live
          </div>
          {isNearCompletion && (
            <div className="bg-destructive text-white text-[9px] font-black px-2 py-1 rounded-lg uppercase tracking-tighter shadow-xl animate-bounce">
              Hot
            </div>
          )}
        </div>
      </div>
      
      <div className="p-5 flex flex-col gap-4 flex-1">
        <div className="space-y-3">
          <div className="flex justify-between items-start gap-2">
            <h3 className="text-lg font-bold text-foreground mb-1 line-clamp-1">{title}</h3>
            {isNearCompletion && <CountdownTimer />}
          </div>

          {isNearCompletion && (
            <div className="flex items-center gap-2 py-1.5 px-3 bg-destructive/5 border border-destructive/10 rounded-xl">
              <Zap className="h-3.5 w-3.5 text-destructive fill-destructive" />
              <p className="text-[10px] font-black text-destructive uppercase tracking-tight">
                Live draw starting soon
              </p>
            </div>
          )}

          <div className="flex justify-between items-end">
            <div>
              <p className="text-muted-foreground text-[10px] uppercase font-bold tracking-widest mb-0.5">Entry Price</p>
              <p className="text-2xl font-black text-primary">${price.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <span className={`text-xs font-bold px-2 py-1 rounded-lg ${isNearCompletion ? 'text-destructive bg-destructive/5' : 'text-primary bg-primary/5'}`}>
                {progress}% Full
              </span>
            </div>
          </div>
          
          <div className="space-y-1.5">
            <Progress 
              value={progress} 
              className={`h-2.5 rounded-full ${isNearCompletion ? 'bg-destructive/10' : 'bg-secondary'}`} 
            />
            <div className="flex justify-between items-center">
              <p className="text-[10px] text-muted-foreground font-semibold uppercase">Progress</p>
              <p className={`text-[10px] font-bold ${isNearCompletion ? 'text-destructive' : 'text-muted-foreground'}`}>
                {remaining}% Slots Left
              </p>
            </div>
          </div>
        </div>

        <Button 
          onClick={() => setIsSheetOpen(true)}
          className={`w-full font-bold h-12 rounded-xl shadow-lg transition-all active:scale-[0.98] ${
            isNearCompletion 
              ? 'bg-destructive hover:bg-destructive/90 text-white shadow-destructive/20' 
              : 'bg-primary hover:bg-primary/90 text-white shadow-primary/20'
          }`}
        >
          {isNearCompletion ? 'Last Slots - Buy Now' : 'Buy Ticket'}
        </Button>
      </div>

      <PaymentSheet 
        isOpen={isSheetOpen} 
        onClose={() => setIsSheetOpen(false)}
        gameTitle={title}
        price={price}
      />
    </div>
  );
}
