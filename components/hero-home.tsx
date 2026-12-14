export default function HeroHome() {
  return (
    <section className="mx-auto my-auto w-full max-w-3xl px-6 py-16 md:pb-28">
      <h1 className="font-serif text-[2.75rem] leading-[1.05] font-normal tracking-tight text-balance md:text-[4rem]">
        A browser you can <em>teach.</em>
      </h1>
      <p className="mt-6 max-w-xl text-lg text-pretty text-muted md:text-xl">
        Show Kordus how your small team puts together a weekly report. Next
        time, it follows your steps. You can pause, correct it, or take over
        anytime.
      </p>
      <a
        href="mailto:ronak@kordus.ai"
        className="mt-8 inline-block border-b border-ink pb-0.5 font-medium transition hover:border-accent hover:text-accent"
      >
        Get in touch &rarr;
      </a>
    </section>
  );
}
