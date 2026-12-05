export default function HeroHome() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="pb-12 text-center md:pb-16">
            <div
              className="mb-4 inline-flex items-center gap-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-indigo-200/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-indigo-200/50"
              data-aos="fade-up"
            >
              <span className="inline-flex bg-linear-to-r from-indigo-400 to-indigo-200 bg-clip-text text-sm font-medium text-transparent">
                Custom Micro-Models for Structured Extraction
              </span>
            </div>
            <h1
              className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-5 font-nacelle text-4xl font-semibold text-transparent md:text-5xl"
              data-aos="fade-up"
            >
              99%+ schema accuracy without prompt whack-a-mole
            </h1>
            <div className="mx-auto max-w-3xl">
              <p
                className="mb-8 text-xl text-indigo-200/65"
                data-aos="fade-up"
                data-aos-delay={200}
              >
                Kordus sits right after your document parser and compiles
                dedicated micro-models for each customer, payer, or document
                type—beating frontier prompts on messy schemas without
                cross-customer regressions.
              </p>
              <div className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center">
                <div data-aos="fade-up" data-aos-delay={400}>
                  <a
                    className="btn group mb-4 w-full bg-linear-to-t from-indigo-600 to-indigo-500 bg-[length:100%_100%] bg-[bottom] text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto"
                    href="mailto:ronak@kordus.ai?subject=Interested%20in%20Kordus"
                  >
                    <span className="relative inline-flex items-center">
                      Email ronak@kordus.ai
                      <span className="ml-1 tracking-normal text-white/50 transition-transform group-hover:translate-x-0.5">
                        -&gt;
                      </span>
                    </span>
                  </a>
                </div>
                <div data-aos="fade-up" data-aos-delay={600}>
                  <a
                    className="btn relative w-full bg-linear-to-b from-gray-800 to-gray-800/60 bg-[length:100%_100%] bg-[bottom] text-gray-300 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] hover:bg-[length:100%_150%] sm:ml-4 sm:w-auto"
                    href="#how-it-works"
                  >
                    How it works
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Pipeline visual card */}
          <div
            className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl bg-gray-900/70 p-6 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-indigo-500),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] md:p-8"
            data-aos="fade-up"
            data-aos-delay={400}
          >
            <div className="mb-5 flex items-center justify-between border-b border-gray-800 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-gray-700" />
                <span className="ml-2 font-mono text-xs text-gray-400">
                  kordus-extraction-pipeline
                </span>
              </div>
              <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 font-mono text-xs text-indigo-300">
                Isolated per-slice micro-models
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {/* Step 1 */}
              <div className="rounded-xl border border-gray-800 bg-gray-950/80 p-4">
                <div className="mb-2 font-mono text-xs uppercase tracking-wider text-indigo-400">
                  1. Upstream Parser
                </div>
                <div className="mb-3 text-sm font-medium text-gray-200">
                  Parsed Markdown &amp; Tables
                </div>
                <div className="space-y-1.5 font-mono text-xs text-gray-400">
                  <div className="rounded bg-gray-900 px-2.5 py-1.5">
                    Reducto / Textract / Vision
                  </div>
                  <div className="rounded bg-gray-900 px-2.5 py-1.5">
                    Payer EOBs, Rent Rolls, POs
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="rounded-xl border border-indigo-500/40 bg-indigo-950/20 p-4">
                <div className="mb-2 font-mono text-xs uppercase tracking-wider text-indigo-300">
                  2. Kordus Micro-Models
                </div>
                <div className="mb-3 text-sm font-medium text-gray-100">
                  Dedicated Adapter per Slice
                </div>
                <div className="space-y-1.5 font-mono text-xs">
                  <div className="flex items-center justify-between rounded bg-indigo-500/15 px-2.5 py-1.5 text-indigo-200">
                    <span>payer_aetna_eob</span>
                    <span className="text-emerald-400">99.4%</span>
                  </div>
                  <div className="flex items-center justify-between rounded bg-indigo-500/15 px-2.5 py-1.5 text-indigo-200">
                    <span>lender_jpm_rentroll</span>
                    <span className="text-emerald-400">99.2%</span>
                  </div>
                  <div className="flex items-center justify-between rounded bg-indigo-500/15 px-2.5 py-1.5 text-indigo-200">
                    <span>erp_netsuite_po</span>
                    <span className="text-emerald-400">99.6%</span>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="rounded-xl border border-gray-800 bg-gray-950/80 p-4">
                <div className="mb-2 font-mono text-xs uppercase tracking-wider text-emerald-400">
                  3. Strict Output
                </div>
                <div className="mb-3 text-sm font-medium text-gray-200">
                  Validated Target JSON
                </div>
                <pre className="overflow-x-auto rounded bg-gray-900 p-2.5 font-mono text-[11px] leading-relaxed text-indigo-200/80">
{`{
  "claim_id": "CLM-88412",
  "allowed_amt": 1420.50,
  "carc_code": "CO-45",
  "regressions": 0
}`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
