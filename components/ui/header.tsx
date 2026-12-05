import Logo from "./logo";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 w-full pt-3 md:pt-5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-14 items-center justify-between gap-4 rounded-2xl border border-white/10 bg-gray-900/85 px-4 shadow-lg shadow-black/25 backdrop-blur-md">
          {/* Site branding */}
          <div className="flex flex-1 items-center">
            <Logo />
          </div>

          {/* Nav links */}
          <nav className="hidden items-center gap-7 text-sm font-medium text-gray-300 md:flex">
            <a href="#problem" className="transition hover:text-white">
              Why Kordus
            </a>
            <a href="#how-it-works" className="transition hover:text-white">
              How It Works
            </a>
            <a href="#use-cases" className="transition hover:text-white">
              Use Cases
            </a>
          </nav>

          {/* Contact CTA */}
          <div className="flex flex-1 items-center justify-end">
            <a
              href="mailto:ronak@kordus.ai?subject=Kordus%20Inquiry"
              className="inline-flex items-center justify-center rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-indigo-500/25 transition hover:bg-indigo-400"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
