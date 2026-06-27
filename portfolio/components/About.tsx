import { FadeIn } from "./FadeIn";

export function About() {
  return (
    <section id="about" className="py-24 md:py-40 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-xs font-mono text-accent tracking-wider">01</span>
            <div className="h-px flex-1 bg-border max-w-[80px]" />
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">About</h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 md:gap-20">
          <FadeIn direction="left">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl border border-border bg-surface/50">
                <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
                </svg>
                <span className="text-sm font-medium text-secondary">Kathmandu University</span>
              </div>
              <div className="text-sm text-muted">B.Tech in AI</div>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="space-y-5 text-base md:text-lg text-secondary leading-[1.8]">
              <p>
                I&apos;m Dipak, an AI student and developer who turns ideas
                into working systems.
              </p>
              <p>
                My journey began with building apps and exploring how software
                can solve everyday problems. Those experiments eventually grew
                into larger systems: from a restaurant automation platform
                managing real workflows to AI-powered applications using
                machine learning and computer vision.
              </p>
              <p>
                Today, I focus on building practical AI solutions. Tools that
                are not only technically interesting, but genuinely useful.
              </p>
              <p>
                Whether it&apos;s helping someone improve their fitness through
                real-time vision, or making Nepali cultural content more
                accessible through AI, I&apos;m interested in technology that
                creates impact beyond the screen.
              </p>
              <p className="text-foreground/80">
                I don&apos;t build to fill a portfolio.
                I build because there are problems worth solving.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
