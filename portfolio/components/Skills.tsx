import { FadeIn } from "./FadeIn";

const skills = [
  {
    label: "Languages",
    items: ["Python", "SQL", "Bash", "Dart", "C++"],
  },
  {
    label: "ML & CV",
    items: ["PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "Hugging Face", "NLTK"],
  },
  {
    label: "Data",
    items: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
  },
  {
    label: "Tools",
    items: ["Git", "Linux", "Jupyter", "Flutter"],
  },
];

export function Skills() {
  return (
    <section className="py-24 md:py-40 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-4 mb-16">
            <span className="text-xs font-mono text-accent tracking-wider">03</span>
            <div className="h-px flex-1 bg-border max-w-[80px]" />
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Skills</h2>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, i) => (
            <FadeIn key={skill.label} delay={i * 80}>
              <div className="p-6 rounded-2xl border border-border/50 bg-surface/30">
                <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {skill.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-mono px-3 py-1.5 rounded-lg bg-tag/60 text-tag-text border border-border/30 hover:border-accent/30 hover:text-accent transition-all duration-200 cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={320}>
          <div className="mt-8 p-6 rounded-2xl border border-border/50 bg-surface/30">
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-accent to-accent-dim" />
              Interests
            </h3>
            <div className="flex flex-wrap gap-2">
              {["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "Data Science"].map(
                (item) => (
                  <span
                    key={item}
                    className="text-xs px-3 py-1.5 rounded-lg border border-accent/20 text-accent/80 bg-accent/5"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
