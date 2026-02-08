"use client"

import { BottomNav } from "@/components/layout/BottomNav";
import { 
  ShieldCheck, 
  Trophy, 
  Users, 
  DollarSign, 
  Star, 
  Clock, 
  ChevronLeft,
  ArrowUpRight,
  Lock,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const chartData = [
  { month: 'Sep', value: 450000 },
  { month: 'Oct', value: 520000 },
  { month: 'Nov', value: 490000 },
  { month: 'Dec', value: 710000 },
  { month: 'Jan', value: 680000 },
  { month: 'Feb', value: 850000 },
];

const chartConfig = {
  value: {
    label: "Prizes Paid",
    color: "hsl(var(--primary))",
  },
};

export default function TrustScorePage() {
  return (
    <main className="min-h-screen bg-background p-4 pb-24">
      <div className="flex items-center gap-4 pt-4 mb-6">
        <Link href="/profile">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ChevronLeft className="h-6 w-6" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold">Trust Score</h1>
      </div>

      {/* Hero Trust Card */}
      <div className="bg-primary p-8 rounded-[2.5rem] text-white shadow-xl mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <ShieldCheck className="h-40 w-40" />
        </div>
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="h-20 w-20 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center border border-white/30">
            <Star className="h-10 w-10 fill-white text-white" />
          </div>
          <div>
            <h2 className="text-5xl font-black mb-1">4.9/5</h2>
            <p className="text-primary-foreground/80 font-bold uppercase tracking-widest text-xs">User Trust Rating</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Verified Platform v1.4</span>
          </div>
        </div>
      </div>

      {/* Visible Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-5 rounded-3xl border border-border/50 shadow-sm space-y-2">
          <div className="h-10 w-10 bg-primary/5 rounded-xl flex items-center justify-center">
            <DollarSign className="h-5 w-5 text-primary" />
          </div>
          <p className="text-2xl font-black">$2.4M+</p>
          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tight">Total Prizes Paid</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-border/50 shadow-sm space-y-2">
          <div className="h-10 w-10 bg-accent/5 rounded-xl flex items-center justify-center">
            <Users className="h-5 w-5 text-accent" />
          </div>
          <p className="text-2xl font-black">12.8k+</p>
          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tight">Active Winners</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-border/50 shadow-sm space-y-2">
          <div className="h-10 w-10 bg-blue-50 rounded-xl flex items-center justify-center">
            <Trophy className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-2xl font-black">15,240</p>
          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tight">Games Completed</p>
        </div>
        <div className="bg-white p-5 rounded-3xl border border-border/50 shadow-sm space-y-2">
          <div className="h-10 w-10 bg-orange-50 rounded-xl flex items-center justify-center">
            <Clock className="h-5 w-5 text-orange-500" />
          </div>
          <p className="text-2xl font-black">4+ Yrs</p>
          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tight">Years Running</p>
        </div>
      </div>

      {/* Growth Chart */}
      <div className="bg-white p-6 rounded-[2rem] border border-border/50 shadow-sm mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-bold text-lg">Payout History</h3>
            <p className="text-xs text-muted-foreground">Monthly prize distribution volume</p>
          </div>
          <div className="flex items-center gap-1 text-primary text-xs font-bold">
            <ArrowUpRight className="h-4 w-4" />
            +24%
          </div>
        </div>
        
        <div className="h-[200px] w-full">
          <ChartContainer config={chartConfig}>
            <BarChart data={chartData}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.1} />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 10, fill: 'hsl(var(--muted-foreground))'}}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={index === chartData.length - 1 ? 'hsl(var(--primary))' : 'hsl(var(--primary)/0.2)'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ChartContainer>
        </div>
      </div>

      {/* Fairness & Performance */}
      <div className="space-y-4 mb-8">
        <h3 className="font-bold text-lg px-1">Performance Benchmarks</h3>
        
        <div className="bg-white p-6 rounded-3xl border border-border/50 shadow-sm space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                <span className="text-sm font-bold">Avg. Payout Speed</span>
              </div>
              <span className="text-sm font-black text-primary">12.4 hrs</span>
            </div>
            <Progress value={92} className="h-2 bg-primary/5" />
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Top 1% in Industry</p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-primary" />
                <span className="text-sm font-bold">Verification Rate</span>
              </div>
              <span className="text-sm font-black text-primary">100.0%</span>
            </div>
            <Progress value={100} className="h-2 bg-primary/5" />
            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">All draws cryptographically sealed</p>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="flex flex-wrap justify-center gap-6 opacity-40 grayscale py-4">
        <div className="flex flex-col items-center">
          <Lock className="h-6 w-6 mb-1" />
          <span className="text-[8px] font-black uppercase tracking-tighter">SSL Secure</span>
        </div>
        <div className="flex flex-col items-center">
          <ShieldCheck className="h-6 w-6 mb-1" />
          <span className="text-[8px] font-black uppercase tracking-tighter">KYC Verified</span>
        </div>
        <div className="flex flex-col items-center">
          <Zap className="h-6 w-6 mb-1" />
          <span className="text-[8px] font-black uppercase tracking-tighter">Instant Withdraw</span>
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
