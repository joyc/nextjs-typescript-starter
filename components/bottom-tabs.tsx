"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User } from "lucide-react";

export default function BottomTabs() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname?.startsWith("/study") || pathname?.startsWith("/word");
  const isMe = pathname?.startsWith("/me");
  const base = "flex-1 text-center py-2 flex items-center justify-center gap-1";
  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 border-t bg-background/95 backdrop-blur shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
      <div className="max-w-md mx-auto flex text-xs">
        <Link className={`${base} ${isHome ? "text-primary font-semibold" : "text-muted-foreground"}`} href="/">
          <Home size={18} /> 首页
        </Link>
        <Link className={`${base} ${isMe ? "text-primary font-semibold" : "text-muted-foreground"}`} href="/me">
          <User size={18} /> 我的
        </Link>
      </div>
    </nav>
  );
}
