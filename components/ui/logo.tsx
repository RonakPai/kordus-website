import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center gap-2.5"
      aria-label="Kordus"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-linear-to-t from-indigo-600 to-indigo-400 text-sm font-semibold text-white shadow-xs">
        K
      </span>
      <span className="font-nacelle text-lg font-semibold tracking-tight text-gray-100">
        Kordus
      </span>
    </Link>
  );
}
