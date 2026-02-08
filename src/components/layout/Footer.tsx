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
          <Link href="https://tiktok.com" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="h-5 w-5"
            >
              <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
            </svg>
          </Link>
        </div>
        
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-4 text-[9px] text-muted-foreground uppercase tracking-[0.2em] font-normal">
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            <span>•</span>
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <span>•</span>
            <Link href="#" className="hover:text-primary transition-colors">Support</Link>
          </div>
          <div className="text-center space-y-1">
            <p className="text-[10px] text-muted-foreground/70 uppercase tracking-[0.1em] font-medium">
              © 2026 NOK – No One Knows
            </p>
            <p className="text-[9px] text-muted-foreground/40 uppercase tracking-[0.1em] font-normal">
              All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
