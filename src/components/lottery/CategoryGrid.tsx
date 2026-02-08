import { Car, Smartphone, Laptop, Gamepad2, Home, Gift, Star, Watch, Zap } from 'lucide-react';

const categories = [
  { id: 1, name: 'Electronics', icon: Smartphone, color: 'bg-blue-50 text-blue-500' },
  { id: 2, name: 'Cars', icon: Car, color: 'bg-green-50 text-green-500' },
  { id: 3, name: 'Bikes', icon: Zap, color: 'bg-orange-50 text-orange-500' },
  { id: 4, name: 'Laptops', icon: Laptop, color: 'bg-purple-50 text-purple-500' },
  { id: 5, name: 'Gadgets', icon: Watch, color: 'bg-pink-50 text-pink-500' },
  { id: 6, name: 'Gaming', icon: Gamepad2, color: 'bg-indigo-50 text-indigo-500' },
  { id: 7, name: 'Home Appliances', icon: Home, color: 'bg-cyan-50 text-cyan-500' },
  { id: 8, name: 'Mystery Box', icon: Gift, color: 'bg-rose-50 text-rose-500' },
  { id: 9, name: 'Premium', icon: Star, color: 'bg-yellow-50 text-yellow-600' },
];

export function CategoryGrid() {
  return (
    <div className="grid grid-cols-3 gap-3">
      {categories.map((cat) => (
        <button
          key={cat.id}
          className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl border border-border/50 shadow-sm transition-all active:scale-95"
        >
          <div className={`p-3 rounded-xl ${cat.color} mb-2`}>
            <cat.icon className="h-6 w-6" />
          </div>
          <span className="text-[10px] font-semibold text-muted-foreground text-center line-clamp-1 uppercase tracking-tight">
            {cat.name}
          </span>
        </button>
      ))}
    </div>
  );
}