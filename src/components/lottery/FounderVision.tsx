import { Quote } from "lucide-react";

export function FounderVision() {
  return (
    <div className="bg-primary/5 rounded-[2.5rem] p-8 border border-primary/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-6 opacity-5 rotate-12">
        <Quote className="h-24 w-24 text-primary" />
      </div>
      <div className="space-y-6 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white rounded-full border border-primary/10 mb-2">
          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Our Mission</span>
        </div>
        
        <div className="space-y-4">
          <h2 className="text-xl font-medium text-foreground leading-tight">
            Our mission is to make aspirational products accessible to everyone — in a way that is fair, transparent, and secure.
          </h2>
          
          <div className="text-sm text-muted-foreground leading-relaxed font-normal">
            <p>
              We exist for people who have dreamed of owning something special but couldn’t justify the full cost. Through a controlled, technology-driven system, we provide equal opportunity for every participant, with verified winners and publicly recorded draws.
            </p>
          </div>
        </div>
        
        <div className="pt-4 flex items-center gap-3 border-t border-primary/10">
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
