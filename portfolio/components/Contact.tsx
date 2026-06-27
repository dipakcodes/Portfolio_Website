import { FadeIn } from "./FadeIn";
import { Magnetic } from "./Magnetic";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-40 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-4 mb-16">
            <span className="text-xs font-mono text-accent tracking-wider">04</span>
            <div className="h-px flex-1 bg-border max-w-[80px]" />
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Get in touch</h2>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="max-w-2xl">
            <p className="text-base md:text-lg text-secondary leading-relaxed mb-10">
              I&apos;m always open to discussing new projects, creative ideas, or
              opportunities to be part of something great.
            </p>

            <div className="space-y-4">
              <Magnetic strength={0.15}>
                <a
                  href="mailto:dipakofficial10@gmail.com"
                  className="group flex items-center gap-4 p-5 rounded-2xl border border-border/50 bg-surface/30 hover:bg-surface-hover hover:border-accent/30 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors duration-200">
                      dipakofficial10@gmail.com
                    </div>
                    <div className="text-xs text-muted mt-0.5">Email</div>
                  </div>
                  <svg className="w-4 h-4 text-muted group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>
              </Magnetic>

              <Magnetic strength={0.15}>
                <a
                  href="https://www.linkedin.com/in/itsdipak/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-5 rounded-2xl border border-border/50 bg-surface/30 hover:bg-surface-hover hover:border-accent/30 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors duration-200">
                      linkedin.com/in/itsdipak
                    </div>
                    <div className="text-xs text-muted mt-0.5">LinkedIn</div>
                  </div>
                  <svg className="w-4 h-4 text-muted group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </a>
              </Magnetic>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
