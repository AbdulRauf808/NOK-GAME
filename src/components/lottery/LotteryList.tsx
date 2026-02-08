import { LotteryCard } from "./LotteryCard";
import {PlaceHolderImages} from "@/lib/placeholder-images";

const lotteries = [
  {
    id: '1',
    title: 'Sport Bike 600cc',
    price: 5.00,
    progress: 85,
    image: PlaceHolderImages[1]?.imageUrl || 'https://picsum.photos/seed/bike/600/400'
  },
  {
    id: '2',
    title: 'Gaming Laptop RTX 4090',
    price: 2.50,
    progress: 45,
    image: PlaceHolderImages[2]?.imageUrl || 'https://picsum.photos/seed/laptop/600/400'
  },
  {
    id: '3',
    title: 'Premium Sedan 2024',
    price: 20.00,
    progress: 65,
    image: PlaceHolderImages[0]?.imageUrl || 'https://picsum.photos/seed/car/600/400'
  }
];

export function LotteryList() {
  return (
    <div className="grid grid-cols-1 gap-6">
      {lotteries.map((lottery) => (
        <LotteryCard key={lottery.id} {...lottery} />
      ))}
    </div>
  );
}
