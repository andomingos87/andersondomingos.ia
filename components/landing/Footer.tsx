import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)] px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 text-center">
        <Logo />
        <p className="text-xs text-[var(--color-text-muted)] tracking-wide">
          © 2026 · @andersondomingos.ia
        </p>
      </div>
    </footer>
  );
}
