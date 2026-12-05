import Image from "next/image";
import BlurredShape from "@/public/images/blurred-shape.svg";

export default function Cta() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -mb-24 ml-20 -translate-x-1/2"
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
        <div className="rounded-3xl border border-indigo-400/25 bg-linear-to-b from-indigo-950/50 via-gray-900/80 to-gray-900/90 px-6 py-14 text-center shadow-2xl shadow-black/40 md:px-12 md:py-20">
          <div className="mx-auto max-w-2xl">
            <h2 className="bg-linear-to-b from-white to-indigo-200 bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              Ready for 99%+ accuracy in production?
            </h2>
            <p className="mb-8 text-lg text-gray-300">
              Tell us about the workflows where off-the-shelf AI models are
              falling short. We&apos;ll show you what custom models can do on
              your own data.
            </p>
            <div className="flex justify-center">
              <a
                className="group inline-flex items-center justify-center rounded-lg bg-indigo-500 px-7 py-3.5 text-base font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400"
                href="mailto:ronak@kordus.ai?subject=Kordus%20Inquiry"
              >
                Contact Us
                <span className="ml-2 text-indigo-200 transition-transform group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
