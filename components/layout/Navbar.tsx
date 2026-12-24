import Link from "next/link";
import ThemedImage from "@/components/ui/ThemedImage";
import MobileMenu from "./MobileMenu";
import { navLinks } from "@/lib/constants";
import ThemeToggle from "../ui/ThemeToggle";

const Navbar = () => {
  return (
    <header className="page-gutters sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="page-container flex h-navbar-mobile items-center justify-between lg:h-navbar"
      >
        {/* Branding */}
        <Link href="/" className="flex items-center gap-3">
          <ThemedImage src="/brand/tv.svg" alt="" width={40} height={40} />

          <span className="font-heading text-lg font-extrabold tracking-tight">Tyler Varzeas</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.url}
              href={link.url}
              className="text-nav text-secondary-text transition-colors hover:text-accent"
            >
              {link.title}
            </Link>
          ))}
        </div>

        <ThemeToggle />

        {/* Mobile navigation */}
        <MobileMenu links={navLinks} />
      </nav>
    </header>
  );
};

export default Navbar;
