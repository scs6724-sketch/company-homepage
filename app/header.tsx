"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { href: "/", label: "홈" },
  { href: "/about", label: "기업소개" },
  { href: "/products", label: "제품소개" },
  { href: "/glass", label: "이미지글래스" },
  { href: "/portfolio", label: "포트폴리오" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 text-black backdrop-blur lg:fixed lg:left-0 lg:w-full">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 pt-2 lg:flex-nowrap lg:px-6 lg:py-5">
        <Link href="/" aria-label="케이라이트 홈" className="flex min-h-11 items-center gap-2 lg:gap-3">
          <img src="/logo.png" alt="" width="122" height="32" className="h-5 w-auto lg:h-8" />
          <span className="text-base font-bold lg:text-2xl">케이라이트</span>
        </Link>
        <nav aria-label="주 메뉴" className="order-last flex w-full justify-between gap-1 lg:order-none lg:ml-auto lg:mr-8 lg:w-auto lg:items-center lg:gap-8">
          {pages.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`flex min-h-11 items-center justify-center whitespace-nowrap border-b-2 px-1 text-sm font-semibold lg:min-h-0 lg:border-0 lg:px-0 lg:text-base ${href === "/" ? "hidden lg:flex" : ""} ${pathname === href ? "border-blue-700 text-blue-800 lg:text-black" : "border-transparent"}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} className="flex min-h-11 items-center rounded-xl bg-black px-4 text-sm font-bold text-white lg:min-h-0 lg:px-5 lg:py-2 lg:text-base">
          견적문의
        </Link>
      </div>
    </header>
  );
}
