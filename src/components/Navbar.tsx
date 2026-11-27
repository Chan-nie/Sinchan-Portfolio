"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Projects", href: "/projects" },
  { name: "About Me", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "AI Chat", href: "/chat" },
];

function StarredSLogo() {
  return (
    <svg
      width="22"
      height="26"
      viewBox="0 0 100 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-[#1E1B3A] transition-transform duration-300 group-hover:scale-105"
    >
      {/* Top Serif + Upper S Curve */}
      <path
        d="M84 14V36C79 26 67 21 52 21C34 21 24 30 24 41C24 52 34 57 46 60L42 66C24 62 12 52 12 39C12 22 29 12 53 12C67 12 77 16 84 14Z"
        fill="currentColor"
      />
      {/* Bottom Serif + Lower S Curve */}
      <path
        d="M16 106V84C21 94 33 99 48 99C66 99 76 90 76 79C76 68 66 63 54 60L58 54C76 58 88 68 88 81C88 98 71 108 47 108C33 108 23 104 16 106Z"
        fill="currentColor"
      />
      {/* Center 4-Point Sparkle */}
      <path
        d="M50 43C51.5 53 54 57 63 60C54 63 51.5 67 50 77C48.5 67 46 63 37 60C46 57 48.5 53 50 43Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1E1B3A]/[0.08] bg-[#FBF5FF]/75 backdrop-blur-xl">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-12 max-w-5xl items-center justify-between px-6"
      >
        <Link
          href="/"
          aria-label="Sinchan Home"
          className="group flex items-center py-1 transition-opacity hover:opacity-80"
        >
          <StarredSLogo />
        </Link>

        <ul className="flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative py-1 text-[13px] tracking-tight transition-colors duration-200 ${
                    isActive
                      ? "font-medium text-[#1E1B3A]"
                      : "font-normal text-[#1E1B3A]/60 hover:text-[#1E1B3A]"
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[13px] h-[1.5px] rounded-full bg-gradient-to-r from-[#E8B4B8] to-[#A8C7FA]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}