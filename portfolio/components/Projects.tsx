"use client";

import Link from "next/link";
import Image from "next/image";
import { FadeIn } from "./FadeIn";
import { TiltCard } from "./TiltCard";
import { projects } from "@/lib/projects";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 md:py-40 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-4 mb-16">
            <span className="text-xs font-mono text-accent tracking-wider">02</span>
            <div className="h-px flex-1 bg-border max-w-[80px]" />
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Projects</h2>
          </div>
        </FadeIn>

        {/* Featured projects - 3D cards with floating screens */}
        <div className="perspective space-y-6">
          {featured.map((project, i) => (
            <FadeIn key={project.name} delay={i * 100}>
              <TiltCard className="group relative rounded-2xl border border-border bg-surface/50 p-6 md:p-8 overflow-hidden">
                {/* Subtle gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent-dim/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-20 flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl md:text-2xl font-bold text-foreground tracking-tight">
                        {project.name}
                      </h3>
                    </div>
                    <p className="text-sm md:text-base text-secondary leading-relaxed max-w-2xl">
                      {project.description}
                    </p>
                    <div className="mt-5 flex items-center gap-2 flex-wrap">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-tag/80 text-tag-text border border-border/50"
                        >
                          {t}
                        </span>
                      ))}
                      <span className="text-xs text-muted ml-2">{project.date}</span>
                    </div>

                    {/* Action buttons */}
                    <div className="mt-6 flex items-center gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent/10 text-accent text-sm font-semibold hover:bg-accent/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                      >
                        View details
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                        </svg>
                      </Link>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border/50 text-secondary text-sm font-medium hover:text-foreground hover:border-border transition-all duration-300"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                          </svg>
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Floating screen preview */}
                  <div className="hidden md:flex items-center justify-center w-[280px] shrink-0">
                    <div className="relative w-full">
                      {/* Main screen */}
                      <div className="relative z-10 rounded-lg overflow-hidden border border-border/40 bg-surface shadow-xl shadow-black/30">
                        <div className="flex items-center gap-1 px-2 py-1 bg-surface border-b border-border/30">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-500/70" />
                          <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/70" />
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500/70" />
                        </div>
                        <div className="relative aspect-[4/3] bg-gradient-to-br from-accent/5 to-accent-dim/5">
                          {project.images && project.images.length > 0 ? (
                            <Image
                              src={project.images[0]}
                              alt={`${project.name} preview`}
                              fill
                              className="object-cover"
                              sizes="280px"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="text-center">
                                <div className="w-10 h-10 mx-auto mb-2 rounded-xl bg-accent/10 flex items-center justify-center">
                                  <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
                                  </svg>
                                </div>
                                <p className="text-[10px] text-muted">{project.name}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Floating mini screen - offset */}
                      <div
                        className="absolute -bottom-3 -left-3 w-[45%] z-20 rounded-md overflow-hidden border border-border/30 bg-surface shadow-lg shadow-black/20 rotate-[-6deg]"
                        style={{ animation: "float 5s ease-in-out infinite" }}
                      >
                        <div className="relative aspect-[3/2] bg-gradient-to-br from-accent/10 to-transparent">
                          {project.images && project.images.length > 1 ? (
                            <Image
                              src={project.images[1]}
                              alt={`${project.name} detail`}
                              fill
                              className="object-cover"
                              sizes="120px"
                            />
                          ) : (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-5 h-5 rounded bg-accent/15" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Decorative corner accent */}
                  <div className="hidden md:block absolute top-0 right-0 w-24 h-24 overflow-hidden rounded-tr-2xl">
                    <div className="absolute -top-12 -right-12 w-24 h-24 rotate-45 bg-accent/10" />
                  </div>
                </div>
              </TiltCard>
            </FadeIn>
          ))}
        </div>

        {/* Other projects - compact */}
        {others.length > 0 && (
          <FadeIn delay={featured.length * 100}>
            <div className="mt-16">
              <h3 className="text-xs font-mono text-muted uppercase tracking-[0.2em] mb-6">
                Other projects
              </h3>
              <div className="grid md:grid-cols-2 gap-3">
                {others.map((project) => (
                  <div
                    key={project.name}
                    className="group relative p-4 rounded-xl border border-border/50 bg-surface/30 hover:bg-surface-hover hover:border-border transition-all duration-200"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors duration-200"
                        >
                          {project.name}
                        </Link>
                        <p className="text-xs text-muted mt-0.5 line-clamp-2">
                          {project.description}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <span className="text-[10px] font-mono text-muted">{project.tech[0]}</span>
                          <span className="text-[10px] text-muted">·</span>
                          <span className="text-[10px] text-muted">{project.date}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-surface transition-all duration-200"
                            aria-label={`${project.name} on GitHub`}
                          >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                          </a>
                        )}
                        <Link
                          href={`/projects/${project.slug}`}
                          className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-surface transition-all duration-200"
                          aria-label={`View ${project.name}`}
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
