"use client";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error("App Route Error:", error);
  }, [error]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ maxWidth: 480, width: '100%', textAlign: 'center' }}>
        <h1 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>出错了</h1>
        <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 16 }}>{error?.message || '页面加载出现问题，请重试。'}</p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          <button onClick={() => location.reload()} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #e5e7eb', background: '#f9fafb' }}>刷新页面</button>
          <button onClick={() => reset()} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #111827', background: '#111827', color: '#fff' }}>重试</button>
        </div>
        {error?.digest && <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 12 }}>Digest: {error.digest}</p>}
      </div>
    </div>
  );
}
