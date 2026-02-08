
"use client"

import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { PaymentSheet } from "./PaymentSheet"
import { useState } from "react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

interface GameCardProps {
  id: string;
  title: string;
  price: number;
  progress: number;
  image: string;
  prizeId?: string;
}

export function GameCard({ id, title, price, progress, image, prizeId }: GameCardProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const remaining = 100 - progress;
  const hint = PlaceHolderImages.find(img => img.id === prizeId)?.imageHint || "prize";

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-border/50 shadow-sm flex flex-col h-full transition-all hover:shadow-md">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          data-ai-hint={hint}
        />
        <div className="absolute top-3 right-3 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
          Live
        </div>
      </div>
      
      <div className="p-5 flex flex-col gap-4 flex-1">
        <div>
          <h3 className="text-lg font-bold text-foreground mb-1 line-clamp-1">{title}</h3>
          <div className="flex justify-between items-end mb-3">
            <div>
              <p className="text-muted-foreground text-[10px] uppercase font-bold tracking-widest mb-0.5">Entry Price</p>
              <p className="text-2xl font-black text-primary">${price.toFixed(2)}</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-primary bg-primary/5 px-2 py-1 rounded-lg">{progress}% Full</span>
            </div>
          </div>
          
          <div className="space-y-1.5">
            <Progress value={progress} className="h-2.5 rounded-full bg-secondary" />
            <div className="flex justify-between items-center">
              <p className="text-[10px] text-muted-foreground font-semibold uppercase">Progress</p>
              <p className="text-[10px] text-muted-foreground font-bold">{remaining}% Slots Left</p>
            </div>
          </div>
        </div>

        <Button 
          onClick={() => setIsSheetOpen(true)}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-12 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
        >
          Buy Ticket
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
