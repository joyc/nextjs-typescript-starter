"use client";
import * as React from "react";
import BottomTabs from "../../components/bottom-tabs";
import { useSearchParams, useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { books, getLocalProgress, isLoggedIn, setLoggedIn } from "../mock/data";

export default function MePage() {
  const search = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const [logged, setLogged] = React.useState(false);
  const [email, setEmail] = React.useState<string | null>(null);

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

  function mockLogin(e: React.FormEvent) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value || "";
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

  return (
    <div className="pb-16">
      <div className="max-w-md mx-auto px-4 py-4">
        <h1 className="text-xl font-semibold mb-3">我的</h1>
        {logged ? (
          <div className="space-y-3">
            <Card>
              <CardContent className="py-4">
                <div className="text-sm text-stone-500">邮箱</div>
                <div className="font-medium">{email}</div>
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
          <DialogTitle>登录到账号</DialogTitle>
        </DialogHeader>
        <DialogContent>
          <form id="loginForm" onSubmit={mockLogin} className="space-y-3">
            <div>
              <label className="block text-sm text-stone-600 mb-1">邮箱</label>
              <input name="email" type="email" required className="w-full h-10 px-3 rounded-lg border border-stone-300" placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm text-stone-600 mb-1">密码</label>
              <input name="password" type="password" required className="w-full h-10 px-3 rounded-lg border border-stone-300" placeholder="••••••" />
            </div>
          </form>
          <div className="text-xs text-stone-500">提示：此为演示登录，后续可接入 /login 与 /register 逻辑。</div>
        </DialogContent>
        <DialogFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>取消</Button>
          <Button type="submit" form="loginForm">登录</Button>
        </DialogFooter>
      </Dialog>

      <BottomTabs />
    </div>
  );
}

