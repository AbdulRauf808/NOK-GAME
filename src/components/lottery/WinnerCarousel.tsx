"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import {Badge} from "@/components/ui/badge"
import {CheckCircle2} from 'lucide-react'
import Image from "next/image"
import {Avatar, AvatarImage, AvatarFallback} from "@/components/ui/avatar"
import {PlaceHolderImages} from "@/lib/placeholder-images"
import { cn } from "@/lib/utils"

const winners = [
  { 
    id: 1, 
    name: "Michael B***", 
    prize: "Luxury Sedan", 
    image: PlaceHolderImages[0]?.imageUrl,
    profileImage: "https://picsum.photos/seed/winner1/100/100",
    date: "Feb 24, 2025"
  },
  { 
    id: 2, 
    name: "Sarah J***", 
    prize: "iPhone 15 Pro", 
    image: PlaceHolderImages[1]?.imageUrl,
    profileImage: "https://picsum.photos/seed/winner2/100/100",
    date: "Feb 23, 2025"
  },
  { 
    id: 3, 
    name: "David R***", 
    prize: "$50k Cash", 
    image: PlaceHolderImages[2]?.imageUrl,
    profileImage: "https://picsum.photos/seed/winner3/100/100",
    date: "Feb 22, 2025"
  },
];

export function WinnerCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });

    const intervalId = setInterval(() => {
      api.scrollNext();
    }, 5000);

    return () => clearInterval(intervalId);
  }, [api]);

  return (
    <div className="space-y-3">
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {winners.map((winner) => (
            <CarouselItem key={winner.id}>
              <div className="relative overflow-hidden rounded-[2rem] aspect-[21/10] w-full bg-slate-900 group shadow-lg">
                <Image
                  src={winner.image || "https://picsum.photos/600/400"}
                  alt={winner.prize}
                  fill
                  className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 p-6 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary" className="bg-primary text-white border-0 text-[9px] font-black uppercase tracking-widest px-2 py-0.5">
                      Recent Winner
                    </Badge>
                    <div className="flex items-center gap-1 text-primary text-[10px] font-bold uppercase tracking-wider">
                      <CheckCircle2 className="h-3 w-3 fill-primary text-white" />
                      Verified
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border-2 border-white/20 shadow-xl">
                      <AvatarImage src={winner.profileImage} alt={winner.name} />
                      <AvatarFallback className="bg-primary text-white text-sm font-black">
                        {winner.name.substring(0, 1)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-white text-xl font-bold leading-tight tracking-tight">
                        {winner.name} won {winner.prize}
                      </h3>
                      <p className="text-white/60 text-[9px] font-bold uppercase tracking-[0.15em] mt-1">
                        Draw completed {winner.date}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* Pagination Dots */}
      <div className="flex justify-center gap-1.5 pt-1">
        {Array.from({ length: count }).map((_, index) => (
          <button
            key={index}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              current === index ? "w-6 bg-primary" : "w-1.5 bg-primary/20"
            )}
            onClick={() => api?.scrollTo(index)}
          />
        ))}
      </div>
    </div>
  )
}
