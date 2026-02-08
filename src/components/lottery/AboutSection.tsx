import { ShieldCheck, Info } from 'lucide-react';

export function AboutSection() {
  return (
    <div className="bg-white rounded-2xl p-6 border border-border/50 shadow-sm space-y-4">
      <div className="flex items-center gap-2">
        <Info className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-bold">About NOK Lottery</h2>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        NOK (No One Knows) is Pakistan's premier transparent lottery platform. We utilize cryptographically secure random selection to ensure every draw is 100% fair and unbiased.
      </p>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-start gap-2">
          <ShieldCheck className="h-4 w-4 text-primary mt-0.5" />
          <div className="space-y-0.5">
            <p className="text-xs font-bold uppercase">Secure</p>
            <p className="text-[10px] text-muted-foreground">Encrypted transactions</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <ShieldCheck className="h-4 w-4 text-primary mt-0.5" />
          <div className="space-y-0.5">
            <p className="text-xs font-bold uppercase">Fair</p>
            <p className="text-[10px] text-muted-foreground">Live & Verified draws</p>
          </div>
        </div>
      </div>
    </div>
  );
}