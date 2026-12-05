import Logo from "./logo";
import Image from "next/image";
import FooterIllustration from "@/public/images/footer-illustration.svg";

export default function Footer() {
  return (
    <footer>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Footer illustration */}
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -translate-x-1/2"
          aria-hidden="true"
        >
          <Image
            className="max-w-none"
            src={FooterIllustration}
            width={1076}
            height={378}
            alt="Footer illustration"
          />
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t py-8 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] sm:flex-row">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="text-sm text-indigo-200/65">
              &copy; 2026 Kordus
            </span>
          </div>
          <a
            className="text-sm text-indigo-200/65 transition hover:text-indigo-400"
            href="mailto:ronak@kordus.ai?subject=Interested%20in%20Kordus"
          >
            ronak@kordus.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
