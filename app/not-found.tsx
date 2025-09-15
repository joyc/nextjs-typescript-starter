export default function NotFound() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>页面未找到</h1>
        <p style={{ fontSize: 14, color: '#6b7280' }}>您访问的页面不存在或已被移动。</p>
      </div>
    </div>
  );
}

