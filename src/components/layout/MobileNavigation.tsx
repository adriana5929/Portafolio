"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useRef } from "react";

export function MobileNavigation({ links, label }: { links: { href: string; label: string }[]; label: string }) {
  const details = useRef<HTMLDetailsElement>(null);
  return <details className="mobile-navigation" ref={details}>
    <summary aria-label={label}><Menu size={21} aria-hidden="true" /> {label}</summary>
    <nav aria-label={label}>{links.map((link) => <Link key={link.href} href={link.href}
      onClick={() => { if (details.current) details.current.open = false; }}>{link.label}</Link>)}</nav>
  </details>;
}