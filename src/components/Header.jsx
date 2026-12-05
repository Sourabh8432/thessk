"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const mobileMenu = useRef(null);

  function closeMenu() {
    mobileMenu.current?.removeAttribute("open");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[#faf9f7]/95 text-black backdrop-blur">
      <div className="relative mx-auto flex min-h-[68px] max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" prefetch={false} onClick={closeMenu} className="inline-flex min-h-11 shrink-0 items-center text-2xl font-black tracking-tight">
          THESSK<span aria-hidden="true" className="text-[#bb3434]">.</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex lg:gap-5">
          {navigation.map(({ label, href }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
              className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-black/70 hover:text-black aria-[current=page]:text-black aria-[current=page]:underline aria-[current=page]:underline-offset-8">
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="hidden min-h-11 shrink-0 items-center rounded-md bg-black px-4 text-sm font-bold text-white hover:bg-[#a42e2e] md:inline-flex">
          Start a project
        </Link>
        <details ref={mobileMenu} onKeyDown={(event) => {
          if (event.key === "Escape" && event.currentTarget.open) {
            closeMenu();
            event.currentTarget.querySelector("summary")?.focus();
          }
        }} className="md:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md border border-black/15 bg-white px-3 text-sm font-bold [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="text-base">☰</span> Menu
          </summary>
          <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full grid max-h-[calc(100dvh-68px)] gap-1 overflow-auto border-b border-black/10 bg-[#faf9f7] px-5 py-3">
            {navigation.map(({ label, href }) => (
              <Link key={href} href={href} onClick={closeMenu} aria-current={pathname === href ? "page" : undefined}
                className="rounded-md px-3 py-3 text-base font-semibold hover:bg-black/5 aria-[current=page]:bg-black/5">
                {label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
