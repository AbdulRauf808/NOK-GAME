"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import {Badge} from "@/components/ui/badge"
import {CheckCircle2} from 'lucide-react'
import Image from "next/image"
import {Avatar, AvatarImage, AvatarFallback} from "@/components/ui/avatar"
import {PlaceHolderImages} from "@/lib/placeholder-images"

const winners = [
  { 
    id: 1, 
    name: "Michael B***", 
    prize: "Luxury Sedan", 
    image: PlaceHolderImages[0]?.imageUrl,
    profileImage: "https://picsum.photos/seed/winner1/100/100" 
  },
  { 
    id: 2, 
    name: "Sarah J***", 
    prize: "iPhone 15 Pro", 
    image: PlaceHolderImages[1]?.imageUrl,
    profileImage: "https://picsum.photos/seed/winner2/100/100"
  },
  { 
    id: 3, 
    name: "David R***", 
    prize: "50k Cash", 
    image: PlaceHolderImages[2]?.imageUrl,
    profileImage: "https://picsum.photos/seed/winner3/100/100"
  },
];

export function WinnerCarousel() {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent>
        {winners.map((winner) => (
          <CarouselItem key={winner.id}>
            <div className="relative overflow-hidden rounded-2xl aspect-[21/9] w-full bg-slate-900 group">
              <Image
                src={winner.image || "https://picsum.photos/600/400"}
                alt={winner.prize}
                fill
                className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="secondary" className="bg-primary/20 text-white border-0 text-[10px] uppercase">
                    Recent Winner
                  </Badge>
                  <div className="flex items-center gap-1 text-primary text-xs font-semibold">
                    <CheckCircle2 className="h-3 w-3 fill-primary text-white" />
                    Verified
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border-2 border-primary/50">
                    <AvatarImage src={winner.profileImage} alt={winner.name} />
                    <AvatarFallback className="bg-primary text-white text-xs font-bold">
                      {winner.name.substring(0, 1)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-white text-lg font-bold leading-tight">
                      {winner.name} won {winner.prize}
                    </h3>
                    <p className="text-white/70 text-[10px] uppercase tracking-wider">
                      Draw completed Feb 24, 2025
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
