import Logo from "./logo";
import Image from "next/image";
import FooterIllustration from "@/public/images/footer-illustration.svg";

export default function Footer() {
  return (
    <footer className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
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
            alt=""
          />
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 sm:flex-row">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="text-sm text-gray-400">&copy; 2026 Kordus</span>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <a
              className="text-gray-300 transition hover:text-white"
              href="mailto:ronak@kordus.ai?subject=Kordus%20Inquiry"
            >
              Contact Us
            </a>
            <span className="text-gray-700">&middot;</span>
            <a
              className="font-mono text-gray-400 transition hover:text-indigo-300"
              href="mailto:ronak@kordus.ai?subject=Kordus%20Inquiry"
            >
              ronak@kordus.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
