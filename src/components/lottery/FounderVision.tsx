import { Quote } from "lucide-react";

export function FounderVision() {
  return (
    <div className="bg-primary/5 rounded-[2.5rem] p-8 border border-primary/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-6 opacity-5 rotate-12">
        <Quote className="h-24 w-24 text-primary" />
      </div>
      <div className="space-y-4 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white rounded-full border border-primary/10 mb-2">
          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Our Mission</span>
        </div>
        
        <h2 className="text-xl font-bold text-foreground">A Note from our Founder</h2>
        
        <p className="text-sm text-muted-foreground leading-relaxed italic font-medium">
          &quot;We started NOK because we saw a fundamental gap in the digital gaming world: trust. Our commitment is simple—to provide an experience where every draw is cryptographically verified and every participant is treated with absolute fairness. We aren&apos;t just building an app; we&apos;re building the future of transparent, secure digital entertainment.&quot;
        </p>
        
        <div className="pt-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center border border-primary/10 font-black text-primary text-xs shadow-sm">
            MR
          </div>
          <div>
            <p className="font-bold text-sm">Marcus Reed</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Founder & CEO, NOK</p>
          </div>
        </div>
      </div>
    </div>
  );
}
