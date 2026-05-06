"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import clsx from "clsx";

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const links = [
    { href: "/", label: "HOME" },
    { href: "/menu", label: "MENU" },
    { href: "/our-story", label: "OUR STORY" },
    { href: "/journal", label: "JOURNAL" },
    { href: "/find-us", label: "FIND US" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#f9f5ee]/80 backdrop-blur-md border-b border-[#ddd5c6]/50">
      <div className="max-w-[1280px] mx-auto px-[24px] h-[80px] flex items-center justify-between">
        <Link href="/" className="text-h2 !text-[24px] text-on-surface">
          Moth & Marigold
        </Link>
        <nav className="hidden md:flex items-center gap-[32px]">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "text-body-sm tracking-[0.1em] uppercase transition-colors duration-300 hover:text-primary",
                  isActive ? "text-primary" : "text-on-surface"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/reservations"
          className="hidden md:inline-block bg-primary text-on-primary px-[24px] py-[12px] text-body-sm tracking-[0.05em] uppercase hover:bg-[#A84E32] transition-colors duration-300"
        >
          RESERVE A TABLE
        </Link>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-on-surface p-[8px] -mr-[8px]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={clsx(
          "fixed inset-0 top-[80px] bg-[#f9f5ee] z-40 flex flex-col px-[24px] py-[40px] transition-transform duration-300 ease-in-out md:hidden",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <nav className="flex flex-col gap-[32px] mb-[40px]">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={clsx(
                  "text-h2 !text-[24px] tracking-[0.1em] uppercase transition-colors duration-300 hover:text-primary border-b border-[#ddd5c6]/30 pb-[16px]",
                  isActive ? "text-primary" : "text-on-surface"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <Link
          href="/reservations"
          onClick={() => setIsMobileMenuOpen(false)}
          className="bg-primary text-center text-on-primary px-[24px] py-[16px] text-body-sm tracking-[0.05em] uppercase hover:bg-[#A84E32] transition-colors duration-300 mt-auto"
        >
          RESERVE A TABLE
        </Link>
      </div>
    </header>
  );
}
