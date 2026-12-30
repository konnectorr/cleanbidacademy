import Link from "next/link";
import { cn } from "@/lib/cn";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  const styles = {
    primary: "bg-brand text-white hover:bg-blue-700",
    secondary: "bg-navy text-white hover:bg-[#0b1f33]",
    ghost: "border border-slate-300 bg-white text-navy hover:bg-slate-50",
  }[variant];
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors",
        styles,
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-2xl border border-slate-200 bg-white p-6 shadow-sm", className)}>{children}</div>;
}

export function PageIntro({ eyebrow, title, lede }: { eyebrow?: string; title: string; lede?: string }) {
  return (
    <header className="mx-auto max-w-3xl px-4 py-12 text-center">
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-wide text-brand">{eyebrow}</p> : null}
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-navy">{title}</h1>
      {lede ? <p className="mt-4 text-lg leading-8 text-slate-600">{lede}</p> : null}
    </header>
  );
}
