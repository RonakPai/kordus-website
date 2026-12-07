import Logo from "./logo";

export default function Header() {
  return (
    <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 pt-8">
      <Logo />
      <a
        href="mailto:ronak@kordus.ai"
        className="text-sm text-muted transition hover:text-ink"
      >
        Contact
      </a>
    </header>
  );
}
