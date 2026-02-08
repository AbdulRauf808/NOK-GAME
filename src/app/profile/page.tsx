import { BottomNav } from "@/components/layout/BottomNav";
import { User, ShieldCheck, History, ChevronRight, Settings, LogOut, Info, Lock, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

export default function ProfilePage() {
  const profileItems = [
    { icon: Star, label: "Trust & Transparency", extra: "4.9/5 Rating", href: "/trust", highlight: true },
    { icon: User, label: "Personal Information", extra: "Verified" },
    { icon: ShieldCheck, label: "KYC Verification", extra: "Completed", isSuccess: true },
    { icon: History, label: "Transaction History" },
    { icon: History, label: "Ticket History" },
    { icon: Lock, label: "Security Settings" },
    { icon: Settings, label: "Spending Limits" },
    { icon: Info, label: "Help & Support" },
  ];

  return (
    <main className="min-h-screen bg-background p-4 pb-24">
      <div className="flex items-center justify-between mb-8 pt-4">
        <h1 className="text-2xl font-bold">Profile</h1>
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
        </Button>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-border/50 shadow-sm flex items-center gap-4 mb-8">
        <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center border-2 border-primary/20">
          <User className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-bold">John Miller</h2>
          <p className="text-xs text-muted-foreground mb-1">john.miller@email.com</p>
          <Badge className="bg-primary/10 text-primary border-0 text-[10px] uppercase font-bold tracking-widest">
            VIP Level 2
          </Badge>
        </div>
      </div>

      <div className="space-y-2">
        {profileItems.map((item, idx) => {
          const content = (
            <div className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-border/50 transition-all hover:bg-slate-50 active:scale-[0.98]">
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 ${item.highlight ? 'bg-primary/5' : 'bg-slate-50'} rounded-xl flex items-center justify-center`}>
                  <item.icon className={`h-5 w-5 ${item.highlight ? 'text-primary' : 'text-muted-foreground'}`} />
                </div>
                <span className={`font-semibold text-sm ${item.highlight ? 'text-primary' : ''}`}>{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.extra && (
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${item.isSuccess || item.highlight ? 'text-primary' : 'text-muted-foreground'}`}>
                    {item.extra}
                  </span>
                )}
                <ChevronRight className="h-4 w-4 text-muted-foreground/50" />
              </div>
            </div>
          );

          if (item.href) {
            return (
              <Link key={idx} href={item.href} className="block w-full">
                {content}
              </Link>
            );
          }

          return (
            <button key={idx} className="w-full block">
              {content}
            </button>
          );
        })}
      </div>

      <div className="mt-8 space-y-4">
        <Button variant="destructive" className="w-full h-12 rounded-2xl flex gap-2 font-bold shadow-lg shadow-destructive/10">
          <LogOut className="h-4 w-4" />
          Logout Account
        </Button>
      </div>

      <div className="my-8 flex items-center justify-center gap-2">
        <ShieldCheck className="h-3 w-3 text-primary" />
        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest text-center">
          Your data is encrypted and never shared with third parties.
        </p>
      </div>

      <Footer />

      <p className="text-center text-[10px] text-muted-foreground uppercase tracking-widest font-normal mb-8">
        NOK Game App v1.0.4 (Secure)
      </p>

      <BottomNav />
    </main>
  );
}
