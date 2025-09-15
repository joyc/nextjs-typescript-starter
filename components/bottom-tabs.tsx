"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomTabs() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname?.startsWith("/study") || pathname?.startsWith("/word");
  const isMe = pathname?.startsWith("/me");
  const base = "flex-1 text-center py-2";
  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 border-t border-stone-200 bg-white">
      <div className="flex text-sm">
        <Link className={`${base} ${isHome ? "text-black font-semibold" : "text-stone-500"}`} href="/">首页</Link>
        <Link className={`${base} ${isMe ? "text-black font-semibold" : "text-stone-500"}`} href="/me">我的</Link>
      </div>
    </nav>
  );
}

