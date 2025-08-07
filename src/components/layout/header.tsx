import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo />
          </Link>
        </div>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="#services" className="transition-colors hover:text-foreground/80 text-foreground/60">Services</Link>
          <Link href="#timeline" className="transition-colors hover:text-foreground/80 text-foreground/60">Timeline</Link>
          <Link href="#partners" className="transition-colors hover:text-foreground/80 text-foreground/60">Partners</Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center">
            <Button asChild>
              <Link href="#contact">Contact Us</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
