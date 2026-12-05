export default function HeroHome() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pt-14 pb-16 md:pt-24 md:pb-24">
          {/* Headline & Copy */}
          <div className="mx-auto max-w-3xl pb-12 text-center md:pb-16">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium tracking-wide text-indigo-300">
              Custom AI Models for Production Workloads
            </div>

            <h1 className="bg-linear-to-b from-white via-gray-100 to-indigo-200 bg-clip-text pb-6 font-nacelle text-4xl font-semibold tracking-tight text-transparent sm:text-5xl md:text-6xl">
              Custom AI models built for 99%+ accuracy
            </h1>

            <p className="mx-auto mb-9 max-w-2xl text-lg leading-relaxed text-gray-300 sm:text-xl">
              General-purpose AI models struggle on specialized business work.
              Kordus automatically builds dedicated, lightweight custom models
              tailored to your exact tasks, customers, and business rules—so
              your AI actually performs in production.
            </p>

            <div className="flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <a
                href="mailto:ronak@kordus.ai?subject=Kordus%20Inquiry"
                className="group inline-flex w-full items-center justify-center rounded-lg bg-indigo-500 px-6 py-3 text-base font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 sm:w-auto"
              >
                Contact Us
                <span className="ml-2 text-indigo-200 transition-transform group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </a>
              <a
                href="#how-it-works"
                className="inline-flex w-full items-center justify-center rounded-lg border border-white/15 bg-white/5 px-6 py-3 text-base font-medium text-gray-200 transition hover:border-white/25 hover:bg-white/10 sm:w-auto"
              >
                How It Works
              </a>
            </div>
          </div>

          {/* Product Architecture Visual */}
          <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-gray-900/75 shadow-2xl shadow-black/50 backdrop-blur-sm">
            {/* Top window bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-gray-950/60 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
                <span className="ml-2 font-mono text-xs text-gray-400">
                  kordus-model-platform
                </span>
              </div>
              <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-300">
                99%+ Production Accuracy
              </span>
            </div>

            {/* 3-Stage Flow */}
            <div className="grid gap-5 p-6 md:grid-cols-3 md:p-8">
              {/* Stage 1 */}
              <div className="flex min-w-0 flex-col rounded-xl border border-white/10 bg-gray-950/80 p-5">
                <div className="mb-1 font-mono text-xs font-medium uppercase tracking-wider text-gray-400">
                  Step 1 · Your Specs
                </div>
                <div className="mb-4 text-base font-semibold text-white">
                  Tasks, Rules &amp; Edge Cases
                </div>
                <div className="space-y-2.5 text-sm text-gray-300">
                  <div className="flex items-center justify-between rounded-lg border border-white/5 bg-gray-900/90 px-3 py-2">
                    <span>Business logic &amp; policies</span>
                    <span className="font-mono text-xs text-indigo-300">
                      Rules
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-white/5 bg-gray-900/90 px-3 py-2">
                    <span>Customer variations</span>
                    <span className="font-mono text-xs text-indigo-300">
                      Per-Slice
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-white/5 bg-gray-900/90 px-3 py-2">
                    <span>Team corrections</span>
                    <span className="font-mono text-xs text-indigo-300">
                      Feedback
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-xs text-gray-400">
                  No massive training datasets or in-house ML engineering
                  required.
                </p>
              </div>

              {/* Stage 2 */}
              <div className="flex min-w-0 flex-col rounded-xl border border-indigo-400/40 bg-indigo-950/30 p-5 shadow-inner shadow-indigo-500/10">
                <div className="mb-1 font-mono text-xs font-medium uppercase tracking-wider text-indigo-300">
                  Step 2 · Kordus
                </div>
                <div className="mb-4 text-base font-semibold text-white">
                  Dedicated Custom Models
                </div>
                <div className="space-y-2.5 font-mono text-xs">
                  <div className="flex items-center justify-between rounded-lg border border-indigo-400/20 bg-indigo-500/15 px-3 py-2.5 text-indigo-100">
                    <span>model_enterprise_a</span>
                    <span className="font-semibold text-emerald-400">
                      99.4%
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-indigo-400/20 bg-indigo-500/15 px-3 py-2.5 text-indigo-100">
                    <span>model_workflow_b</span>
                    <span className="font-semibold text-emerald-400">
                      99.2%
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-indigo-400/20 bg-indigo-500/15 px-3 py-2.5 text-indigo-100">
                    <span>model_customer_c</span>
                    <span className="font-semibold text-emerald-400">
                      99.6%
                    </span>
                  </div>
                </div>
                <p className="mt-4 text-xs text-indigo-200/80">
                  Each customer or workflow gets its own isolated, specialized
                  model.
                </p>
              </div>

              {/* Stage 3 */}
              <div className="flex min-w-0 flex-col rounded-xl border border-white/10 bg-gray-950/80 p-5">
                <div className="mb-1 font-mono text-xs font-medium uppercase tracking-wider text-emerald-400">
                  Step 3 · Production
                </div>
                <div className="mb-4 text-base font-semibold text-white">
                  Reliable Outcomes at Scale
                </div>
                <div className="space-y-2.5 text-sm text-gray-200">
                  <div className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-gray-900/90 px-3 py-2">
                    <span className="text-emerald-400">&#x2713;</span>
                    <span>99%+ task accuracy</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-gray-900/90 px-3 py-2">
                    <span className="text-emerald-400">&#x2713;</span>
                    <span>Zero cross-customer regressions</span>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-lg border border-white/5 bg-gray-900/90 px-3 py-2">
                    <span className="text-emerald-400">&#x2713;</span>
                    <span>Fast, low-cost inference</span>
                  </div>
                </div>
                <p className="mt-4 text-xs text-gray-400">
                  Drop-in API endpoints that keep improving as your business
                  scales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
