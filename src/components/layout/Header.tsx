"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Heart, Menu, X } from "lucide-react";
import { headerNav } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 18);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Con el menú móvil abierto se bloquea el scroll de la página: así el menú (con su propio scroll) se puede deslizar hasta el final.
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  function isDropdownActive(items: readonly { href: string }[]) {
    return items.some((item) => pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`)));
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        scrolled ? "px-3 pt-2.5 sm:px-6" : "px-0 pt-0",
      )}
    >
      <div
        className={cn(
          "mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 xl:gap-4 backdrop-blur-md transition-all duration-300 sm:px-6 lg:px-8",
          scrolled
            ? "rounded-2xl border border-[#1B365D]/12 bg-[#FAF8F5]/90 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.14)]"
            : "border-b border-[#1B365D]/8 bg-[#FAF8F5]/85",
        )}
      >
        <Logo tone="dark" />

        <nav ref={navRef} aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {headerNav.map((entry) => {
              if (entry.kind === "link") {
                const active = pathname === entry.href;
                return (
                  <li key={entry.href}>
                    <Link
                      href={entry.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-2.5 text-sm xl:px-3.5 font-medium transition-colors",
                        active
                          ? "bg-[#EEF3F0] font-semibold text-[#1B365D]"
                          : "text-[#1F2421]/80 hover:bg-[#F2EFE9] hover:text-[#1B365D]",
                      )}
                    >
                      {entry.label}
                    </Link>
                  </li>
                );
              }

              const isOpen = openDropdown === entry.id;
              const activeGroup = isDropdownActive(entry.items);

              return (
                <li
                  key={entry.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(entry.id)}
                  onMouseLeave={() => setOpenDropdown((current) => (current === entry.id ? null : current))}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenDropdown((current) => (current === entry.id ? null : entry.id))}
                    className={cn(
                      "inline-flex min-h-11 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-sm xl:px-3.5 font-medium transition-colors",
                      activeGroup || isOpen
                        ? "bg-[#EEF3F0] font-semibold text-[#1B365D]"
                        : "text-[#1F2421]/80 hover:bg-[#F2EFE9] hover:text-[#1B365D]",
                    )}
                  >
                    {entry.label}
                    <ChevronDown
                      className={cn("size-4 text-[#4A6B5D] transition-transform duration-200", isOpen && "rotate-180")}
                      aria-hidden
                    />
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      aria-label={entry.label}
                      className="absolute left-0 top-full w-72 pt-2"
                    >
                      <div className="rounded-2xl border border-[#1B365D]/12 bg-[#FAF8F5]/95 p-2 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)] backdrop-blur-md">
                        {entry.items.map((sub) => {
                          const subActive = pathname === sub.href;
                          return (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              role="menuitem"
                              onClick={() => setOpenDropdown(null)}
                              aria-current={subActive ? "page" : undefined}
                              className={cn(
                                "block rounded-xl px-3.5 py-2.5 transition-colors",
                                subActive ? "bg-[#EEF3F0]" : "hover:bg-[#F2EFE9]",
                              )}
                            >
                              <span className="block text-sm font-semibold text-[#1F2421]">{sub.label}</span>
                              <span className="mt-0.5 block text-xs leading-5 text-[#525B56]">{sub.description}</span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/peticiones"
            className="hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#C88A36] px-4 text-sm xl:px-5 font-semibold text-[#FAF8F5] shadow-[0_10px_28px_-10px_rgba(200,138,54,0.65)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#B07628] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#4A6B5D] sm:inline-flex"
          >
            <Heart className="size-4" aria-hidden />
            Pedir oración
          </Link>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#1B365D]/12 bg-[#F2EFE9]/80 text-[#1B365D] transition hover:bg-[#EEF3F0] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="menu-movil"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="menu-movil"
          aria-label="Principal móvil"
          className="mx-auto mt-2 max-h-[calc(100dvh-6rem)] max-w-7xl overflow-y-auto overscroll-contain rounded-3xl border border-[#1B365D]/12 bg-[#FAF8F5]/95 p-4 shadow-[0_20px_50px_-15px_rgba(27,54,93,0.18)] backdrop-blur-md lg:hidden"
        >
          <div className="space-y-3">
            {headerNav.map((entry) =>
              entry.kind === "link" ? (
                <Link
                  key={entry.href}
                  href={entry.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={pathname === entry.href ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center rounded-2xl px-4 text-base font-medium transition-colors",
                    pathname === entry.href
                      ? "bg-[#EEF3F0] font-semibold text-[#1B365D]"
                      : "text-[#1F2421] hover:bg-[#F2EFE9]",
                  )}
                >
                  {entry.label}
                </Link>
              ) : (
                <div key={entry.id} className="rounded-2xl bg-[#F2EFE9]/75 p-3">
                  <p className="px-2 pb-1.5 text-xs font-semibold tracking-[0.16em] text-[#4A6B5D] uppercase">
                    {entry.label}
                  </p>
                  <ul className="space-y-1">
                    {entry.items.map((sub) => (
                      <li key={sub.href}>
                        <Link
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          aria-current={pathname === sub.href ? "page" : undefined}
                          className={cn(
                            "flex min-h-11 items-center justify-between rounded-xl px-3 text-sm font-medium transition-colors",
                            pathname === sub.href
                              ? "bg-[#EEF3F0] font-semibold text-[#1B365D]"
                              : "text-[#1F2421]/85 hover:bg-[#FAF8F5]",
                          )}
                        >
                          <span>{sub.label}</span>
                          <span className="text-xs text-[#525B56]">{sub.description.split(" ")[0]}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            )}

            <Link
              href="/peticiones"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C88A36] px-5 text-base font-semibold text-[#FAF8F5] shadow-[0_10px_28px_-10px_rgba(200,138,54,0.6)] transition hover:bg-[#B07628]"
            >
              <Heart className="size-4" aria-hidden />
              Pedir oración
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
