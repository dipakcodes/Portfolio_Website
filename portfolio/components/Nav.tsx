"use client";

import { useEffect, useState } from "react";
import { Magnetic } from "./Magnetic";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 md:px-12 transition-all duration-300 ${
        scrolled ? "glass" : "bg-transparent"
      }`}
    >
      <Magnetic>
        <a href="#" className="text-sm font-semibold text-foreground tracking-tight">
          dipak<span className="text-accent">.</span>
        </a>
      </Magnetic>
      <div className="flex items-center gap-8">
        {["About", "Projects", "Contact"].map((item) => (
          <Magnetic key={item} strength={0.2}>
            <a
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-secondary hover:text-foreground transition-colors duration-200 underline-grow"
            >
              {item}
            </a>
          </Magnetic>
        ))}
      </div>
    </nav>
  );
}
