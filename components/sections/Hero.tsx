import TrackedLink from "@/components/ui/TrackedLink";
import { ArrowUpRight } from "lucide-react";

import { buttonVariants } from "../ui/Button";
import { heroLinks } from "@/lib/constants";
import ThemedImage from "@/components/ui/ThemedImage";

const Hero = () => {
  return (
    <section className="hero-section page-gutters">
      <div className="page-container gap-4 md:flex md:items-center md:justify-between">
        <div className="flex flex-col gap-6">
          <h1 className="text-hero">Tyler Varzeas</h1>

          <span className="font-mono text-nav text-accent">Full-Stack Software Engineer</span>

          <p className="max-w-reading text-lead text-secondary-text">
            I build scalable web applications with React, Next.js, and TypeScript, connecting
            intuitive interfaces to reliable APIs and relational databases.
          </p>

          <TrackedLink
            placement="hero"
            eventName="schedule_call_click"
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
          </TrackedLink>

          <div className="flex items-center gap-3">
            {heroLinks.map((link) => (
              <TrackedLink
                placement="hero"
                eventName={link.eventName}
                className="flex gap-1 border-b border-border pb-2 text-secondary-text hover:border-primary-text hover:text-primary-text"
                href={link.url}
                key={link.url}
              >
                {link.title}

                {link.icon}
              </TrackedLink>
            ))}
          </div>
        </div>

        <ThemedImage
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
