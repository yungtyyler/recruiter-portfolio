import Link from "next/link";
import Image from "next/image";

interface NavLink {
  url: string;
  title: string;
}

const navLinks: NavLink[] = [
  { url: "#work", title: "Work" },
  { url: "#experience", title: "Experience" },
  { url: "#stack", title: "Stack" },
  { url: "#contact", title: "Contact" },
];

const Navbar = () => {
  return (
    <header className="page-gutters background-blur-md sticky top-0 z-50 border-b bg-background/90">
      <nav className="page-container flex h-navbar-mobile items-center justify-between lg:h-navbar">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/brand/tv.svg" alt="" width={40} height={40} />

          <span className="font-heading text-lg font-extrabold tracking-tight">Tyler Varzeas</span>
        </Link>

        <div className="flex items-center justify-between gap-4">
          {navLinks.map((link, i) => (
            <Link key={i} href={link.url}>
              {link.title}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
