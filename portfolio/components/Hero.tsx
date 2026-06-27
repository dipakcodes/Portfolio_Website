"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Magnetic } from "./Magnetic";

export function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-12 overflow-hidden">
      {/* Ambient gradient orbs */}
      <div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full opacity-20 blur-[120px]"
        style={{
          background: "radial-gradient(circle, #818cf8, transparent)",
          transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`,
          transition: "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      />
      <div
        className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full opacity-15 blur-[120px]"
        style={{
          background: "radial-gradient(circle, #c084fc, transparent)",
          transform: `translate(${mousePos.x * -0.3}px, ${mousePos.y * -0.3}px)`,
          transition: "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      />

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12 md:gap-20">
          <div className="flex-1 text-center md:text-left">
            {/* Status badge */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-surface/50 mb-8"
              style={{ animation: "fadeUp 600ms cubic-bezier(0.23, 1, 0.32, 1) forwards" }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-secondary">
                Open to opportunities
              </span>
            </div>

            <h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95]"
              style={{ animation: "fadeUp 600ms cubic-bezier(0.23, 1, 0.32, 1) 100ms forwards", opacity: 0 }}
            >
              Dipak
              <br />
              <span className="gradient-text">Shah</span>
            </h1>

            <p
              className="mt-6 md:mt-8 text-base md:text-lg text-secondary max-w-md leading-relaxed"
              style={{ animation: "fadeUp 600ms cubic-bezier(0.23, 1, 0.32, 1) 200ms forwards", opacity: 0 }}
            >
              AI student at Kathmandu University building things with
              machine learning, computer vision, and whatever language
              the problem needs.
            </p>

            <div
              className="mt-10 flex items-center gap-5 justify-center md:justify-start"
              style={{ animation: "fadeUp 600ms cubic-bezier(0.23, 1, 0.32, 1) 300ms forwards", opacity: 0 }}
            >
              <Magnetic>
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-accent to-accent-dim text-sm font-semibold text-white transition-all duration-200 hover:shadow-[0_0_30px_-5px_rgba(129,140,248,0.5)]"
                >
                  View work
                  <svg
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="https://github.com/dipakcodes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-medium text-secondary hover:text-foreground hover:border-muted transition-all duration-200"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
              </Magnetic>
            </div>
          </div>

          {/* Photo with 3D effect */}
          <div
            className="shrink-0"
            style={{
              transform: `perspective(800px) rotateY(${mousePos.x * 0.05}deg) rotateX(${-mousePos.y * 0.05}deg)`,
              transition: "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
              animation: "fadeUp 600ms cubic-bezier(0.23, 1, 0.32, 1) 200ms forwards",
              opacity: 0,
            }}
          >
            <div className="relative">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-accent/30 to-accent-dim/20 blur-lg opacity-60" />
              <Image
                src="/photo.jpg"
                alt="Dipak Shah"
                width={220}
                height={220}
                className="relative rounded-3xl object-cover border border-border/50"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.2em] text-muted">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-muted to-transparent" />
      </div>
    </section>
  );
}
