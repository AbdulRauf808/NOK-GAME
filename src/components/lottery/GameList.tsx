
import { GameCard } from "./GameCard";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const games = [
  {
    id: '1',
    prizeId: 'prize-bike',
    title: 'Sport Bike 600cc',
    price: 5.00,
    progress: 85,
  },
  {
    id: '2',
    prizeId: 'prize-laptop',
    title: 'Gaming Laptop RTX 4090',
    price: 2.50,
    progress: 45,
  },
  {
    id: '3',
    prizeId: 'prize-car',
    title: 'Premium Sedan 2024',
    price: 20.00,
    progress: 65,
  },
  {
    id: '4',
    prizeId: 'prize-phone',
    title: 'iPhone 15 Pro Max',
    price: 1.00,
    progress: 92,
  },
  {
    id: '5',
    prizeId: 'prize-watch',
    title: 'Smart Watch Ultra 2',
    price: 0.50,
    progress: 30,
  },
  {
    id: '6',
    prizeId: 'prize-scooter',
    title: 'Electric Commuter Scooter',
    price: 2.00,
    progress: 78,
  },
  {
    id: '7',
    prizeId: 'prize-mystery',
    title: 'Mystery Tech Bundle',
    price: 1.50,
    progress: 55,
  },
  {
    id: '8',
    prizeId: 'prize-audio',
    title: 'Noise Cancelling Headphones',
    price: 1.00,
    progress: 40,
  },
  {
    id: '9',
    prizeId: 'prize-vr',
    title: 'Next-Gen VR Headset',
    price: 3.50,
    progress: 60,
  },
  {
    id: '10',
    prizeId: 'prize-tv',
    title: '75" 4K Smart OLED TV',
    price: 4.50,
    progress: 25,
  }
];

export function GameList() {
  return (
    <div className="grid grid-cols-1 gap-6 pb-4">
      {games.map((game) => {
        const placeholder = PlaceHolderImages.find(img => img.id === game.prizeId);
        return (
          <GameCard 
            key={game.id} 
            {...game} 
            image={placeholder?.imageUrl || 'https://picsum.photos/seed/game/600/400'} 
          />
        );
      })}
    </div>
  );
}
