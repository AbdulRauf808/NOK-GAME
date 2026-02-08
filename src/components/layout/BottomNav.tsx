import Link from 'next/link';
import {Home, Ticket, Trophy, Wallet, User} from 'lucide-react';

const navItems = [
  { icon: Home, label: 'Home', href: '/' },
  { icon: Ticket, label: 'My Tickets', href: '/my-tickets' },
  { icon: Trophy, label: 'Winners', href: '/winners' },
  { icon: Wallet, label: 'Wallet', href: '/wallet' },
  { icon: User, label: 'Profile', href: '/profile' },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bottom-nav-blur border-t z-50 px-6">
      <div className="h-full max-w-lg mx-auto flex items-center justify-between">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex flex-col items-center justify-center gap-1 group"
          >
            <item.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            <span className="text-[10px] font-medium text-muted-foreground group-hover:text-primary uppercase tracking-tight">
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}