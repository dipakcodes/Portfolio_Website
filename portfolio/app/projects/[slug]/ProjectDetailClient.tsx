"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";

interface ProjectDetailClientProps {
  project: Project;
}

export function ProjectDetailClient({ project }: ProjectDetailClientProps) {
  const [loaded, setLoaded] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const hasImages = project.images.length > 0;

  useEffect(() => {
    requestAnimationFrame(() => setLoaded(true));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Back button */}
      <div className="fixed top-6 left-6 z-50">
        <Link
          href="/#projects"
          className="group flex items-center gap-2 px-4 py-2 rounded-xl glass text-sm font-medium text-secondary hover:text-foreground transition-all duration-300"
        >
          <svg
            className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </Link>
      </div>

      {/* Hero section with floating screens */}
      <section className="relative pt-24 pb-16 px-6 md:px-12 overflow-hidden">
        {/* Background accent */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Floating screens hero */}
          <div
            className={`relative h-[300px] md:h-[400px] mb-12 transition-all duration-1000 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {hasImages ? (
              <>
                {/* Main large screen */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] max-w-[500px] z-20">
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-br from-accent/20 via-transparent to-accent-dim/20 rounded-2xl blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative rounded-xl overflow-hidden border border-border/50 bg-surface shadow-2xl shadow-black/50">
                      <div className="flex items-center gap-1.5 px-3 py-2 bg-surface border-b border-border/50">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                        <div className="ml-2 flex-1 h-4 rounded-md bg-muted/20" />
                      </div>
                      <div className="relative aspect-video">
                        <Image
                          src={project.images[activeImage]}
                          alt={`${project.name} screenshot`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Side floating screens */}
                {project.images.length > 1 && (
                  <div
                    className="hidden md:block absolute left-[5%] top-[15%] w-[25%] max-w-[200px] z-10"
                    style={{ animation: "float 6s ease-in-out infinite" }}
                  >
                    <div className="relative group cursor-pointer" onClick={() => setActiveImage(1)}>
                      <div className="absolute -inset-1 bg-accent/10 rounded-xl blur-md opacity-40 group-hover:opacity-80 transition-opacity duration-500" />
                      <div className="relative rounded-lg overflow-hidden border border-border/30 bg-surface shadow-xl shadow-black/40 rotate-[-4deg] group-hover:rotate-0 transition-transform duration-500">
                        <div className="relative aspect-video">
                          <Image
                            src={project.images[1]}
                            alt={`${project.name} screenshot 2`}
                            fill
                            className="object-cover"
                            sizes="200px"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {project.images.length > 2 && (
                  <div
                    className="hidden md:block absolute right-[5%] top-[20%] w-[25%] max-w-[200px] z-10"
                    style={{ animation: "float 6s ease-in-out infinite 1s" }}
                  >
                    <div className="relative group cursor-pointer" onClick={() => setActiveImage(2)}>
                      <div className="absolute -inset-1 bg-accent-dim/10 rounded-xl blur-md opacity-40 group-hover:opacity-80 transition-opacity duration-500" />
                      <div className="relative rounded-lg overflow-hidden border border-border/30 bg-surface shadow-xl shadow-black/40 rotate-[3deg] group-hover:rotate-0 transition-transform duration-500">
                        <div className="relative aspect-video">
                          <Image
                            src={project.images[2]}
                            alt={`${project.name} screenshot 3`}
                            fill
                            className="object-cover"
                            sizes="200px"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* Placeholder when no images */
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] max-w-[500px]">
                <div className="relative">
                  <div className="absolute -inset-1 bg-gradient-to-br from-accent/20 via-transparent to-accent-dim/20 rounded-2xl blur-lg opacity-60" />
                  <div className="relative rounded-xl overflow-hidden border border-border/50 bg-surface shadow-2xl shadow-black/50">
                    <div className="flex items-center gap-1.5 px-3 py-2 bg-surface border-b border-border/50">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                      <div className="ml-2 flex-1 h-4 rounded-md bg-muted/20" />
                    </div>
                    <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-accent/5 to-accent-dim/5">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-accent/10 flex items-center justify-center">
                          <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
                          </svg>
                        </div>
                        <p className="text-sm text-muted">Screenshots coming soon</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Project info */}
          <div
            className={`text-center transition-all duration-700 delay-300 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight gradient-text">
                {project.name}
              </h1>
            </div>

            <div className="flex items-center justify-center gap-4 mb-6">
              {project.role && (
                <span className="text-sm text-secondary">{project.role}</span>
              )}
              <span className="w-1 h-1 rounded-full bg-muted" />
              <span className="text-sm text-muted font-mono">{project.date}</span>
            </div>

            {/* Tech stack */}
            <div className="flex items-center justify-center gap-2 flex-wrap mb-8">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-tag/80 text-tag-text border border-border/50"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* GitHub button */}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-foreground text-background font-semibold text-sm hover:bg-foreground/90 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                View on GitHub
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Content section */}
      <section className="px-6 md:px-12 pb-24">
        <div className="max-w-4xl mx-auto">
          {/* About this project */}
          <div
            className={`mb-16 transition-all duration-700 delay-500 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <h2 className="text-lg font-bold tracking-tight mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-accent" />
              About this project
            </h2>
            <p className="text-secondary leading-relaxed text-base md:text-lg">
              {project.longDescription}
            </p>
          </div>

          {/* Key highlights */}
          <div
            className={`mb-16 transition-all duration-700 delay-700 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <h2 className="text-lg font-bold tracking-tight mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-accent" />
              Key highlights
            </h2>
            <div className="space-y-3">
              {project.highlights.map((highlight, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl bg-surface/50 border border-border/30"
                >
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <span className="text-sm text-secondary leading-relaxed">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image gallery */}
          {hasImages && (
            <div
              className={`transition-all duration-700 delay-[900ms] ${
                loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <h2 className="text-lg font-bold tracking-tight mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-accent" />
                Gallery
              </h2>
              <div className="grid gap-4">
                {project.images.map((img, i) => (
                  <div
                    key={i}
                    className="relative group rounded-xl overflow-hidden border border-border/30 bg-surface"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative aspect-video">
                      <Image
                        src={img}
                        alt={`${project.name} screenshot ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 768px"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom nav */}
          <div
            className={`mt-16 pt-8 border-t border-border/30 transition-all duration-700 delay-[1100ms] ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors duration-300"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back to all projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
