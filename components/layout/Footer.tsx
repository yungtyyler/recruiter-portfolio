import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";

const currentYear = new Date().getFullYear();

interface FooterLink {
  url: string;
  title: string;
}

const footerLinks: FooterLink[] = [
  {
    title: "GitHub",
    url: "https://github.com/yungtyyler",
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/tyler-varzeas",
  },
  {
    title: "Resume",
    url: "/resume.pdf",
  },
];

const Footer = () => {
  return (
    <footer className="page-gutters border-t bg-background py-8 lg:py-10">
      <div className="page-container flex flex-col items-center justify-between gap-6 md:flex-row">
        {/* Branding */}
        <div className="flex items-center gap-3">
          <Link href="/" aria-label="Tyler Varzeas homepage">
            <Image src="/brand/tv.svg" alt="" width={32} height={32} />
          </Link>

          <p className="text-sm text-secondary-text">&copy; {currentYear} Tyler Varzeas</p>
        </div>

        {/* Professional links */}
        <nav aria-label="Footer navigation" className="flex items-center gap-6">
          {footerLinks.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-1 text-nav text-secondary-text transition-colors hover:text-accent"
            >
              {link.title}

              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />
            </a>
          ))}
        </nav>

        {/* Back to top */}
        <a
          href="#top"
          className="group flex items-center gap-2 text-nav text-secondary-text transition-colors hover:text-accent"
        >
          Back to top
          <ArrowUp
            size={16}
            aria-hidden="true"
            className="transition-transform motion-safe:group-hover:-translate-y-1"
          />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
