import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="font-serif text-xl font-medium tracking-tight text-ink"
      aria-label="Kordus"
    >
      Kordus
    </Link>
  );
}
