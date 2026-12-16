import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "../ui/Button";
import type { HeroLink } from "@/lib/types";
import Image from "next/image";

const heroLinks: HeroLink[] = [
  {
    title: "GitHub",
    url: "https://github.com/yungtyyler",
    icon: <ArrowUpRight size={18} aria-hidden="true" className="place-self-center" />,
  },
  {
    title: "LinkedIn",
    url: "https://www.linkedin.com/in/tyler-varzeas",
    icon: <ArrowUpRight size={18} aria-hidden="true" className="place-self-center" />,
  },
  {
    title: "Resume",
    url: "/resume.pdf",
    icon: <ArrowDown size={18} aria-hidden="true" className="place-self-center" />,
  },
];

const Hero = () => {
  return (
    <section className="hero-section page-gutters">
      <div className="page-container gap-4 md:flex md:items-center md:justify-between">
        <div className="flex flex-col gap-6">
          <span className="font-mono text-nav text-accent">Tyler Varzeas</span>

          <h1 className="text-hero">
            Full-Stack
            <br />
            Software Engineer
          </h1>

          <p className="max-w-reading text-lead text-secondary-text">
            I build scalable web applications with React, Next.js, and TypeScript, connecting
            intuitive interfaces to reliable APIs and relational databases.
          </p>

          <a
            href="https://calendly.com/tyler-varzeas/30min"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              size: "lg",
              className: "w-fit",
            })}
          >
            Schedule a Call
            <ArrowUpRight aria-hidden="true" />
          </a>

          <div className="flex items-center gap-3">
            {heroLinks.map((link, i) => (
              <Link
                className="flex gap-1 border-b border-border pb-2 text-secondary-text hover:border-primary-text hover:text-primary-text"
                href={link.url}
                key={i}
              >
                {link.title}

                {link.icon}
              </Link>
            ))}
          </div>
        </div>

        <Image
          src="/illustrations/architecture.svg"
          alt="Full-stack application architecture showing React, Next.js, TypeScript REST APIs, and PostgreSQL"
          width={464}
          height={368}
          className="mt-4 h-auto w-full rounded-2xl border border-border md:mt-0 md:max-w-108 md:rounded-none md:border-0"
          loading="eager"
        />
      </div>
    </section>
  );
};

export default Hero;
