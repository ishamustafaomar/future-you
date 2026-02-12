import { Logo } from "@/components/icons/Logo";

export function Footer() {
  return (
    <footer className="relative border-t border-navy-800/50 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Logo size="sm" />
        <p className="text-sm text-neutral">
          AI-powered decision simulation. Use wisely.
        </p>
      </div>
    </footer>
  );
}
