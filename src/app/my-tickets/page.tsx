import { BottomNav } from "@/components/layout/BottomNav";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Ticket, Calendar, ArrowRight } from "lucide-react";

export default function MyTicketsPage() {
  return (
    <main className="min-h-screen bg-background p-4 pb-24">
      <h1 className="text-2xl font-bold pt-4 mb-6 px-1">My Tickets</h1>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="w-full h-12 bg-white border border-border/50 rounded-2xl p-1 mb-6">
          <TabsTrigger value="active" className="flex-1 rounded-xl font-bold text-sm data-[state=active]:bg-primary data-[state=active]:text-white">Active</TabsTrigger>
          <TabsTrigger value="completed" className="flex-1 rounded-xl font-bold text-sm data-[state=active]:bg-primary data-[state=active]:text-white">Past Draws</TabsTrigger>
        </TabsList>
        
        <TabsContent value="active" className="space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-border/50 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 rotate-12 group-hover:rotate-0 transition-transform">
              <Ticket className="h-24 w-24" />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold">Sport Bike 600cc</h3>
                  <p className="text-xs text-muted-foreground">Draw ends in 2 days</p>
                </div>
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase">Active</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-dashed">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase font-bold">Entry ID</p>
                  <p className="font-mono font-bold text-primary">#ENTRY-X902</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-muted-foreground uppercase font-bold">Price</p>
                  <p className="font-bold">Rs. 500</p>
                </div>
              </div>

              <button className="w-full py-2 flex items-center justify-center gap-2 text-primary font-bold text-sm">
                View Draw Status <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="completed">
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-3 opacity-50">
            <Calendar className="h-12 w-12 text-muted-foreground" />
            <div>
              <p className="font-bold">No past entries</p>
              <p className="text-sm text-muted-foreground">Your draw history will appear here.</p>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <BottomNav />
    </main>
  );
}