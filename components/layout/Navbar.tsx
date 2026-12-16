import Link from "next/link";
import Image from "next/image";
import MobileMenu from "./MobileMenu";

export interface NavLink {
  url: string;
  title: string;
}

export const navLinks: NavLink[] = [
  { url: "#work", title: "Work" },
  { url: "#experience", title: "Experience" },
  { url: "#stack", title: "Stack" },
  { url: "#contact", title: "Contact" },
];

const Navbar = () => {
  return (
    <header className="page-gutters sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="page-container flex h-navbar-mobile items-center justify-between lg:h-navbar"
      >
        {/* Branding */}
        <Link href="/" className="flex items-center gap-3">
          <Image src="/brand/tv.svg" alt="" width={40} height={40} />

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

        {/* Mobile navigation */}
        <MobileMenu links={navLinks} />
      </nav>
    </header>
  );
};

export default Navbar;
