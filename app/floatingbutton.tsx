"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function FloatingButton() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <div className={`contact-shortcuts fixed left-1/2 z-30 w-full max-w-md -translate-x-1/2 px-4 lg:bottom-6 ${pathname === "/contact" ? "hidden lg:block" : ""}`}>
      <div className="flex gap-3">
        <a href="tel:01057105493" className="flex-1 rounded-full bg-black py-3 text-center font-bold text-white shadow-xl lg:hidden">전화 상담</a>
        <button onClick={() => alert("전화 상담: 010-5710-5493")} className="hidden flex-1 rounded-full bg-black py-4 text-center font-bold text-white shadow-xl lg:block">전화번호 보기</button>
        <Link href="/contact" className="flex-1 rounded-full border border-gray-200 bg-white py-3 text-center font-bold text-black shadow-xl lg:py-4">문의하기</Link>
      </div>
    </div>
  );
}
