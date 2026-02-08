import {WalletHeader} from '@/components/layout/WalletHeader';
import {WinnerCarousel} from '@/components/lottery/WinnerCarousel';
import {CategoryGrid} from '@/components/lottery/CategoryGrid';
import {LotteryList} from '@/components/lottery/LotteryList';
import {BottomNav} from '@/components/layout/BottomNav';
import {AboutSection} from '@/components/lottery/AboutSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <WalletHeader />
      
      <div className="px-4 space-y-6 mt-4">
        <WinnerCarousel />
        
        <div className="space-y-2">
          <h2 className="text-lg font-semibold px-1">Quick Categories</h2>
          <CategoryGrid />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-lg font-semibold">Active Draws</h2>
            <button className="text-primary text-sm font-medium">View All</button>
          </div>
          <LotteryList />
        </div>

        <AboutSection />
      </div>

      <BottomNav />
    </main>
  );
}