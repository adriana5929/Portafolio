"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { ChevronDown, Menu } from "lucide-react";

type NavLink = { href: string; label: string };
export function PortfolioNavigation({ primary, extra, label, more, menu }: {
  primary: NavLink[]; extra: NavLink[]; label: string; more: string; menu: string;
}) {
  const pathname = usePathname();
  const desktop = useRef<HTMLDetailsElement>(null);
  const mobile = useRef<HTMLDetailsElement>(null);
  function active(href: string) { return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"); }
  function links(items: NavLink[], close?: React.RefObject<HTMLDetailsElement | null>) {
    return items.map(({ href, label: text }) => <Link key={href} href={href} aria-current={active(href) ? "page" : undefined}
      onClick={() => { if (close?.current) close.current.open = false; }}>{text}</Link>);
  }
  return <>
    <nav className="portfolio-navigation" aria-label={label}>
      {links(primary)}
      <details ref={desktop} className="nav-dropdown"><summary className={extra.some((item) => active(item.href)) ? "active" : ""}>{more} <ChevronDown size={14} aria-hidden="true" /></summary>
        <div className="nav-popover">{links(extra, desktop)}</div>
      </details>
    </nav>
    <details ref={mobile} className="mobile-portfolio-nav"><summary><Menu size={20} aria-hidden="true" /> {menu}</summary>
      <nav className="nav-popover" aria-label={label}>{links([...primary, ...extra], mobile)}</nav>
    </details>
  </>;
}