"use client";
import * as React from "react";
export const dynamic = 'force-dynamic';
import { Suspense } from "react";
import BottomTabs from "../../components/bottom-tabs";
import MobileHeader from "../../components/mobile-header";
import { useSearchParams, useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { books, getLocalProgress, isLoggedIn, setLoggedIn } from "../mock/data";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";

function MePageInner() {
  const search = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [logged, setLogged] = React.useState(false);
  const [email, setEmail] = React.useState<string | null>(null);
  const [mode, setMode] = React.useState<"login" | "register">("login");

  React.useEffect(() => {
    const needLogin = search.get("login") === "1";
    const lg = isLoggedIn();
    setLogged(lg);
    if (!lg && needLogin) setOpen(true);
    if (lg) {
      setEmail(localStorage.getItem("auth:email") || "user@example.com");
    }
  }, [search]);

  function handleLogout() {
    setLoggedIn(false);
    localStorage.removeItem('auth:email');
    setLogged(false);
    router.push("/");
  }

  function mockLogin(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const form = document.getElementById("loginForm") as HTMLFormElement | null;
    const email = (form?.elements.namedItem("email") as HTMLInputElement)?.value || "";
    setLoggedIn(true);
    localStorage.setItem('auth:email', email || 'user@example.com');
    setOpen(false);
    setLogged(true);
    setEmail(email || 'user@example.com');
    const redirect = search.get("redirect");
    if (redirect) router.push(redirect);
  }

  function mockRegister(e?: React.FormEvent) {
    if (e) e.preventDefault();
    const form = document.getElementById("loginForm") as HTMLFormElement | null;
    const email = (form?.elements.namedItem("email") as HTMLInputElement)?.value || "";
    setLoggedIn(true);
    localStorage.setItem('auth:email', email || 'user@example.com');
    setOpen(false);
    setLogged(true);
    setEmail(email || 'user@example.com');
    const redirect = search.get("redirect");
    if (redirect) router.push(redirect);
  }

  const recents = books
    .map((b) => {
      const p = getLocalProgress(b.bookId);
      const progress = p ? Math.round(((p.lastWordRank ?? 0) / b.wordsCount) * 100) : 0;
      return { ...b, progress };
    })
    .filter((x) => x.progress > 0)
    .sort((a, b) => b.progress - a.progress);

  const totalStudied = books.reduce((sum, b) => {
    const p = getLocalProgress(b.bookId);
    return sum + Math.min(p?.lastWordRank ?? 0, b.wordsCount);
  }, 0);
  const totalWords = books.reduce((sum, b) => sum + b.wordsCount, 0);

  return (
    <div className="pb-24">
      <MobileHeader title="我的" />
      <div className="max-w-md mx-auto px-4 py-4">
        {/* 页面标题已在 Header 中展示，这里不重复渲染以避免错位 */}
        {logged ? (
          <div className="space-y-3">
            <Card>
              <CardContent className="py-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-stone-900 text-white flex items-center justify-center font-semibold">
                    {email?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <div className="text-sm text-stone-500">邮箱</div>
                    <div className="font-medium">{email}</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm text-stone-600">
                  <div>总进度</div>
                  <div className="font-medium text-stone-900">{totalStudied} / {totalWords}</div>
                </div>
                <div className="mt-3">
                  <Button variant="secondary" onClick={handleLogout}>退出登录</Button>
                </div>
              </CardContent>
            </Card>
            <div>
              <h2 className="text-base font-semibold mb-2">最近学习记录</h2>
              {recents.length === 0 ? (
                <div className="text-sm text-stone-500">暂无记录</div>
              ) : (
                <div className="space-y-2">
                  {recents.map((r) => (
                    <div key={r.bookId} className="flex items-center justify-between border-b border-stone-100 py-2">
                      <div>
                        <div className="font-medium">{r.title}</div>
                        <div className="text-sm text-stone-500">进度 {r.progress}%</div>
                      </div>
                      <Button onClick={() => router.push(`/study/${r.bookId}`)}>继续</Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div>
            <div className="text-stone-600 mb-3">您还未登录</div>
            <Button onClick={() => setOpen(true)}>登录 / 注册</Button>
          </div>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogHeader>
          <DialogTitle>
            <div className="flex items-center gap-2">
              <button
                aria-label="登录"
                className={`px-3 h-8 rounded-full text-sm ${mode === 'login' ? 'bg-black text-white' : 'bg-stone-100 text-stone-700'}`}
                onClick={() => setMode('login')}
              >登录</button>
              <button
                aria-label="注册"
                className={`px-3 h-8 rounded-full text-sm ${mode === 'register' ? 'bg-black text-white' : 'bg-stone-100 text-stone-700'}`}
                onClick={() => setMode('register')}
              >注册</button>
            </div>
          </DialogTitle>
        </DialogHeader>
        <DialogContent>
          <form id="loginForm" className="space-y-3">
            <div>
              <Label className="mb-1">邮箱</Label>
              <Input name="email" type="email" required placeholder="you@example.com" />
            </div>
            <div>
              <Label className="mb-1">密码</Label>
              <Input name="password" type="password" required placeholder="••••••" />
            </div>
          </form>
          <div className="text-xs text-stone-500">提示：可直接跳转到登录/注册页，或使用下方“快速体验”无需注册。</div>
        </DialogContent>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>取消</Button>
          <div className="flex gap-2 flex-1 justify-end">
            <Button variant="secondary" onClick={() => router.push(`/register?redirect=${encodeURIComponent(search.get('redirect') || '/')}`)}>去注册页</Button>
            <Button variant="secondary" onClick={() => router.push(`/login?redirect=${encodeURIComponent(search.get('redirect') || '/')}`)}>去登录页</Button>
            <Button onClick={() => { mode === 'login' ? mockLogin() : mockRegister(); }}>快速体验</Button>
          </div>
        </DialogFooter>
      </Dialog>

      <BottomTabs />
    </div>
  );
}

export default function MePage() {
  return (
    <Suspense fallback={<div className="p-4">加载中...</div>}>
      <MePageInner />
    </Suspense>
  );
}
