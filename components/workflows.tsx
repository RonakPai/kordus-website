export default function Workflows() {
  return (
    <>
      {/* Problem vs Solution Comparison */}
      <section id="problem" className="relative py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t border-white/10 pt-16 md:pt-20">
            <div className="mx-auto max-w-3xl pb-12 text-center md:pb-16">
              <p className="mb-3 text-sm font-medium text-indigo-400">
                Why Kordus
              </p>
              <h2 className="bg-linear-to-b from-white to-indigo-200 bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
                General-purpose models fall short on specialized work
              </h2>
              <p className="text-lg text-gray-300">
                Off-the-shelf AI models are built to be generalists, so they
                make costly mistakes on real-world business tasks where every
                customer, workflow, and edge case has its own rules.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {/* Old Way */}
              <div className="rounded-2xl border border-white/10 bg-gray-900/50 p-7 md:p-8">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-rose-500/25 bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-300">
                  Off-the-Shelf AI · One-Size-Fits-All
                </div>
                <h3 className="mb-5 font-nacelle text-xl font-semibold text-white">
                  Unreliable accuracy and constant prompt babysitting
                </h3>
                <ul className="space-y-3.5 text-sm leading-relaxed text-gray-300">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 text-rose-400">&#x2715;</span>
                    <span>
                      General models miss nuanced domain rules and edge cases in
                      production.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 text-rose-400">&#x2715;</span>
                    <span>
                      Stuffing dozens of exceptions into massive prompts
                      degrades quality and reliability.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 text-rose-400">&#x2715;</span>
                    <span>
                      Fixing an error for one customer silently breaks
                      performance for another.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 text-rose-400">&#x2715;</span>
                    <span>
                      Traditional fine-tuning is too slow, expensive, and
                      data-hungry to maintain per customer.
                    </span>
                  </li>
                </ul>
              </div>

              {/* With Kordus */}
              <div className="rounded-2xl border border-indigo-400/35 bg-linear-to-b from-indigo-950/40 to-gray-900/60 p-7 shadow-lg shadow-indigo-500/5 md:p-8">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  With Kordus · Dedicated Custom Models
                </div>
                <h3 className="mb-5 font-nacelle text-xl font-semibold text-white">
                  99%+ accuracy tailored to every workflow
                </h3>
                <ul className="space-y-3.5 text-sm leading-relaxed text-gray-200">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 text-emerald-400">&#x2713;</span>
                    <span>
                      Automatically builds a dedicated custom model for each
                      customer, domain, or task.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 text-emerald-400">&#x2713;</span>
                    <span>
                      Encodes your exact business logic and edge cases directly
                      into the model weights.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 text-emerald-400">&#x2713;</span>
                    <span>
                      Every model is isolated—improving one customer never
                      regresses another.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 text-emerald-400">&#x2713;</span>
                    <span>
                      Economical to spin up and serve thousands of specialized
                      models without an ML team.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="border-t border-white/10 pt-16 md:pt-20">
            <div className="mx-auto max-w-3xl pb-12 text-center md:pb-16">
              <p className="mb-3 text-sm font-medium text-indigo-400">
                How It Works
              </p>
              <h2 className="bg-linear-to-b from-white to-indigo-200 bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
                From brittle prompts to custom models in three steps
              </h2>
              <p className="text-lg text-gray-300">
                Kordus automates custom model building so any engineering team
                can deploy high-accuracy, specialized AI without managing
                training pipelines or GPUs.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {/* Card 1 */}
              <div className="rounded-2xl border border-white/10 bg-gray-900/60 p-7 transition hover:border-indigo-400/40">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 font-mono text-sm font-semibold text-indigo-300">
                  01
                </div>
                <h3 className="mb-2.5 font-nacelle text-lg font-semibold text-white">
                  Define your task and rules
                </h3>
                <p className="text-sm leading-relaxed text-gray-300">
                  Share your task requirements, business logic, and examples of
                  what accurate output looks like—for one workflow or hundreds
                  of customer variations.
                </p>
              </div>

              {/* Card 2 */}
              <div className="rounded-2xl border border-white/10 bg-gray-900/60 p-7 transition hover:border-indigo-400/40">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 font-mono text-sm font-semibold text-indigo-300">
                  02
                </div>
                <h3 className="mb-2.5 font-nacelle text-lg font-semibold text-white">
                  Compile dedicated custom models
                </h3>
                <p className="text-sm leading-relaxed text-gray-300">
                  Kordus automatically compiles your rules and examples into
                  lightweight, specialized models—hosted and ready behind a
                  simple API.
                </p>
              </div>

              {/* Card 3 */}
              <div className="rounded-2xl border border-white/10 bg-gray-900/60 p-7 transition hover:border-indigo-400/40">
                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/15 font-mono text-sm font-semibold text-indigo-300">
                  03
                </div>
                <h3 className="mb-2.5 font-nacelle text-lg font-semibold text-white">
                  Improve continuously to 99%+
                </h3>
                <p className="text-sm leading-relaxed text-gray-300">
                  Whenever your team spots a mistake, that specific model learns
                  from the correction immediately—pushing accuracy past 99%
                  without breaking anything else.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
