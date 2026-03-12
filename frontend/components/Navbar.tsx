import { Sprout } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/Button";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-primary font-heading font-bold text-xl transition-transform hover:scale-105">
          <Sprout className="w-6 h-6" />
          <span>AgriLease GIS</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-foreground/80">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/map" className="hover:text-primary transition-colors">Explore Map</Link>
          <Link href="/listings" className="hover:text-primary transition-colors">Listings</Link>
          <Link href="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:flex" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Post a Field</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
