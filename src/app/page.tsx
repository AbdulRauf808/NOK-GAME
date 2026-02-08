import {WalletHeader} from '@/components/layout/WalletHeader';
import {WinnerCarousel} from '@/components/lottery/WinnerCarousel';
import {CategoryGrid} from '@/components/lottery/CategoryGrid';
import {GameList} from '@/components/lottery/GameList';
import {BottomNav} from '@/components/layout/BottomNav';
import {AboutSection} from '@/components/lottery/AboutSection';
import {LiveActivityFeed} from '@/components/lottery/LiveActivityFeed';
import {DrawArchive} from '@/components/lottery/DrawArchive';
import {FounderVision} from '@/components/lottery/FounderVision';
import {StatsCounter} from '@/components/lottery/StatsCounter';
import {Footer} from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <WalletHeader />
      
      <div className="px-4 space-y-8 mt-16 pb-12">
        <StatsCounter />
        
        <WinnerCarousel />
        
        <LiveActivityFeed />
        
        <div className="space-y-3">
          <h2 className="text-lg font-bold px-1 text-foreground">Quick Categories</h2>
          <CategoryGrid />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-lg font-bold text-foreground">Active Games</h2>
            <button className="text-primary text-sm font-bold">View All</button>
          </div>
          <GameList />
        </div>

        <DrawArchive />

        <FounderVision />

        <AboutSection />

        <Footer />
      </div>

      <BottomNav />
    </main>
  );
}
