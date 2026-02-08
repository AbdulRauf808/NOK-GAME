import { Instagram, Facebook, Youtube } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="pt-12 pb-8 px-4 space-y-8 border-t border-border/50">
      <div className="flex flex-col items-center gap-6">
        <div className="flex items-center gap-10">
          <Link href="https://instagram.com" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
            <Instagram className="h-5 w-5" />
          </Link>
          <Link href="https://facebook.com" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
            <Facebook className="h-5 w-5" />
          </Link>
          <Link href="https://youtube.com" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
            <Youtube className="h-5 w-5" />
          </Link>
        </div>
        
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-4 text-[9px] text-muted-foreground uppercase tracking-[0.2em] font-normal">
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            <span>•</span>
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <span>•</span>
            <Link href="#" className="hover:text-primary transition-colors">Support</Link>
          </div>
          <p className="text-[9px] text-muted-foreground/50 uppercase tracking-[0.2em] font-normal">
            © 2025 NOK Game Platform
          </p>
        </div>
      </div>
    </footer>
  );
}
