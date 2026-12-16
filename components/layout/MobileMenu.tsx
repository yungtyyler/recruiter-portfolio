"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { MyLink } from "@/lib/types";

interface MobileMenuProps {
  links: MyLink[];
}

const MobileMenu = ({ links }: MobileMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    const breakpoint = window.matchMedia("(min-width: 48rem)");

    const handleResize = () => {
      if (breakpoint.matches) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    breakpoint.addEventListener("change", handleResize);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
      breakpoint.removeEventListener("change", handleResize);
    };
  }, [isOpen]);

  return (
    <div
      ref={menuRef}
      className="md:hidden"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls={isOpen ? "mobile-navigation" : undefined}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex size-11 items-center justify-center rounded-button text-primary-text transition-colors hover:bg-tag-background"
      >
        {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduceMotion ? 0 : -8 }}
            transition={{
              duration: reduceMotion ? 0 : 0.2,
              ease: "easeOut",
            }}
            className="page-gutters absolute inset-x-0 top-full border-y bg-background py-4 shadow-card"
          >
            <div className="page-container flex flex-col">
              {links.map((link) => (
                <Link
                  key={link.url}
                  href={link.url}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-12 items-center font-medium text-secondary-text transition-colors hover:text-accent"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileMenu;
