"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

function NavItem({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== "/" && pathname?.startsWith(href));

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className="relative whitespace-nowrap px-4 py-2 text-[0.7rem] uppercase tracking-[0.3em] text-brand-cream/75 transition hover:text-brand-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/60 md:text-sm md:tracking-[0.25em]"
    >
      <span>{label}</span>
      {isActive ? (
        <span className="absolute inset-x-3 -bottom-1 h-[2px] rounded-full bg-brand-gold shadow-glow-gold" />
      ) : null}
    </Link>
  );
}

export function NavBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-black/60 backdrop-blur-xl">
      <div className="light-beam" aria-hidden="true" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-wrap items-center gap-4 px-6 py-6 lg:flex-nowrap lg:px-10">
        <Link
          href="/"
          className="font-display text-xl uppercase tracking-[0.55em] text-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold/60"
        >
          BibleStem Studios
        </Link>
        <nav className="flex flex-1 items-center justify-end gap-1 overflow-x-auto pb-1 md:gap-2">
          {navLinks.map((link) => (
            <NavItem key={link.href} {...link} />
          ))}
        </nav>
      </div>
    </header>
  );
}

