import Image from "next/image";
import BlurredShapeGray from "@/public/images/blurred-shape-gray.svg";
import BlurredShape from "@/public/images/blurred-shape.svg";

const useCases = [
  {
    title: "Complex Data Extraction",
    description:
      "Pull reliable information from messy documents, records, and reports where general-purpose models routinely miss edge cases.",
  },
  {
    title: "Classification & Routing",
    description:
      "Categorize claims, transactions, support requests, and operational events using each customer's exact taxonomy and rules.",
  },
  {
    title: "Domain Summarization",
    description:
      "Generate consistent, accurate summaries that follow strict industry terminology, compliance standards, and client preferences.",
  },
  {
    title: "Data Transformation",
    description:
      "Convert unstructured operational inputs into clean, consistent formats tailored to each enterprise customer's internal systems.",
  },
  {
    title: "Policy & Compliance Review",
    description:
      "Apply nuanced, company-specific guidelines and exception handling reliably across high-stakes financial, healthcare, and legal workflows.",
  },
  {
    title: "Per-Customer Specialization",
    description:
      "Spin up dedicated, isolated models for every enterprise customer you onboard—delivering bespoke accuracy at software scale.",
  },
];

export default function Features() {
  return (
    <section id="use-cases" className="relative py-16 md:py-24">
      <div
        className="pointer-events-none absolute top-0 left-1/2 -z-10 -mt-20 -translate-x-1/2"
        aria-hidden="true"
      >
        <Image
          className="max-w-none"
          src={BlurredShapeGray}
          width={760}
          height={668}
          alt=""
        />
      </div>
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -mb-80 -translate-x-[120%] opacity-50"
        aria-hidden="true"
      >
        <Image
          className="max-w-none"
          src={BlurredShape}
          width={760}
          height={668}
          alt=""
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t border-white/10 pt-16 md:pt-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center md:pb-16">
            <p className="mb-3 text-sm font-medium text-indigo-400">
              Use Cases
            </p>
            <h2 className="bg-linear-to-b from-white to-indigo-200 bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              Built for teams where accuracy actually matters
            </h2>
            <p className="text-lg text-gray-300">
              Wherever off-the-shelf AI models hit an accuracy ceiling, Kordus
              builds specialized custom models that get the job done right every
              time.
            </p>
          </div>

          {/* Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {useCases.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-gray-900/50 p-6 transition hover:border-indigo-400/35"
              >
                <div className="mb-3 h-2 w-2 rounded-full bg-indigo-400" />
                <h3 className="mb-2 font-nacelle text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-300">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
