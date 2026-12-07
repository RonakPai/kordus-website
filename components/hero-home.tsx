const beliefs = [
  {
    title: "Specific beats general.",
    body: "A smaller model trained on the right slice of work often outperforms a much larger one prompted to handle everything.",
  },
  {
    title: "Your corrections are the data.",
    body: "The fixes your reviewers and operators already make every day are the best training signal you have. Most of it goes unused.",
  },
  {
    title: "Prove it in production.",
    body: "We would rather show a model working on your workload, measured on your evals, than quote a benchmark.",
  },
];

export default function HeroHome() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6">
      <section className="pt-24 pb-20 md:pt-36 md:pb-28">
        <h1 className="max-w-2xl font-serif text-[2.75rem] leading-[1.05] font-normal tracking-tight md:text-[4rem]">
          Custom models for the work general models get wrong.
        </h1>
        <p className="mt-8 max-w-xl text-lg text-muted md:text-xl">
          Kordus works with AI teams to build custom models for narrow,
          high-stakes jobs, where every customer brings its own rules and a
          shared prompt can only go so far.
        </p>
        <a
          href="mailto:ronak@kordus.ai"
          className="mt-10 inline-block border-b border-ink pb-0.5 font-medium transition hover:border-accent hover:text-accent"
        >
          Get in touch &rarr;
        </a>
      </section>

      <section className="grid gap-4 border-t border-rule py-14 md:grid-cols-[180px_1fr] md:gap-10">
        <h2 className="font-serif text-xl italic text-muted">The gap</h2>
        <div className="max-w-xl space-y-5">
          <p>
            Frontier models are generalists. They handle the common path well.
          </p>
          <p>
            In production, the hard part is usually the long tail: the rules,
            formats, and judgment calls that change from one customer to the
            next. Prompts keep growing. A fix for one case breaks another. The
            team ends up spending more time patching than building.
          </p>
        </div>
      </section>

      <section className="grid gap-4 border-t border-rule py-14 md:grid-cols-[180px_1fr] md:gap-10">
        <h2 className="font-serif text-xl italic text-muted">How we work</h2>
        <div className="max-w-xl space-y-5">
          <p>
            We work closely with a small number of teams at a time. We start
            with where things break, learn from the corrections your team is
            already making, and train models for that specific slice of work.
          </p>
          <p>Success is measured on your evals, not ours.</p>
        </div>
      </section>

      <section className="grid gap-4 border-t border-rule py-14 md:grid-cols-[180px_1fr] md:gap-10">
        <h2 className="font-serif text-xl italic text-muted">What we believe</h2>
        <div className="max-w-xl space-y-7">
          {beliefs.map((b) => (
            <p key={b.title}>
              <span className="font-medium">{b.title}</span> {b.body}
            </p>
          ))}
        </div>
      </section>

      <section className="border-t border-rule py-20 md:py-28">
        <p className="max-w-xl font-serif text-3xl leading-snug text-balance md:text-4xl">
          If your AI keeps getting the same things wrong, we&apos;d like to
          hear about it.
        </p>
        <a
          href="mailto:ronak@kordus.ai"
          className="mt-8 inline-block border-b border-ink pb-0.5 font-medium transition hover:border-accent hover:text-accent"
        >
          Get in touch &rarr;
        </a>
      </section>
    </div>
  );
}
