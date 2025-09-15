"use client";
import { useRouter } from "next/navigation";

export default function MobileHeader({
  title,
  back,
  right,
  className = "",
}: {
  title: string;
  back?: boolean;
  right?: React.ReactNode;
  className?: string;
}) {
  const router = useRouter();
  return (
    <header className={`sticky top-0 z-40 bg-background/80 backdrop-blur border-b ${className}`}>
      <div className="max-w-md mx-auto px-4 h-12 flex items-center justify-between">
        <div className="min-w-[24px]">
          {back ? (
            <button
              aria-label="返回"
              className="p-1 rounded-md hover:bg-secondary active:bg-secondary"
              onClick={() => router.back()}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          ) : null}
        </div>
        <div className="text-base font-semibold truncate">{title}</div>
        <div className="min-w-[24px] flex items-center justify-end">{right ?? null}</div>
      </div>
    </header>
  );
}
