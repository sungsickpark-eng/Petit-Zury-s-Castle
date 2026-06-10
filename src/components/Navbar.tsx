"use client";

import { useState } from "react";

const NAV_ITEMS = [
  { href: "#home", label: "🏠 홈" },
  { href: "#about", label: "👤 자기소개" },
  { href: "#hobby", label: "🎮 취미" },
  { href: "#favorites", label: "🧱 좋아하는 것" },
  { href: "#dino", label: "🦖 공룡 TOP5" },
  { href: "#gallery", label: "📸 갤러리" },
  { href: "#dream", label: "✨ 꿈" },
  { href: "#message", label: "💌 인사말" },
  { href: "#guestbook", label: "📖 방명록" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-pink bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a href="#home" className="font-display text-xl text-pink-deep">
          쁘띠주리 🐱
        </a>

        {/* 모바일 메뉴 버튼 */}
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="btn-pop rounded-full bg-pink px-4 py-2 font-display text-white sm:hidden"
        >
          {open ? "닫기 ✖" : "메뉴 🍓"}
        </button>

        {/* 데스크탑 메뉴 */}
        <nav className="hidden flex-wrap justify-end gap-2 sm:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1 font-display text-sm text-foreground transition hover:bg-pink-light hover:text-pink-deep"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* 모바일 펼침 메뉴 */}
      {open && (
        <nav className="flex flex-col gap-1 border-t-2 border-pink-light bg-white px-4 py-3 sm:hidden">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-full px-3 py-2 font-display text-foreground transition hover:bg-pink-light hover:text-pink-deep"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
