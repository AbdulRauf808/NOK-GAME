"use client"

import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { PaymentSheet } from "./PaymentSheet"
import { useState } from "react"

interface LotteryCardProps {
  id: string;
  title: string;
  price: number;
  progress: number;
  image: string;
}

export function LotteryCard({ id, title, price, progress, image }: LotteryCardProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const remaining = 100 - progress;

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-border/50 shadow-sm flex flex-col h-full">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur rounded-full px-3 py-1 text-[10px] font-bold text-primary shadow-sm border border-primary/20 uppercase tracking-wider">
          Win {title}
        </div>
      </div>
      
      <div className="p-4 flex flex-col gap-4 flex-1">
        <div>
          <div className="flex justify-between items-end mb-2">
            <div>
              <p className="text-muted-foreground text-[10px] uppercase font-bold tracking-widest">Entry Price</p>
              <h3 className="text-xl font-bold text-foreground">Rs. {price.toLocaleString()}</h3>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-primary">{progress}% Full</span>
            </div>
          </div>
          
          <div className="space-y-1">
            <Progress value={progress} className="h-2 rounded-full bg-secondary" />
            <p className="text-[10px] text-muted-foreground font-medium text-right">{remaining}% Remaining</p>
          </div>
        </div>

        <Button 
          onClick={() => setIsSheetOpen(true)}
          className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-11 rounded-xl shadow-md shadow-primary/20"
        >
          Buy Ticket
        </Button>
      </div>

      <PaymentSheet 
        isOpen={isSheetOpen} 
        onClose={() => setIsSheetOpen(false)}
        lotteryTitle={title}
        price={price}
      />
    </div>
  );
}