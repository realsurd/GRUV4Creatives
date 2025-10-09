"use client";
import React, { useEffect, useState } from 'react';
import PageMaxWidth from '@/components/page-max-width';

async function fetcher(path: string) {
  const base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8001';
  const res = await fetch(`${base}${path}`, { credentials: 'include' });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export default function NotificationsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const load = () =>
    fetcher('/api/notifications/')
      .then(setItems)
      .catch((e) => setError(String(e?.message || e)));

  useEffect(() => {
    load();
  }, []);

  const markAll = async () => {
    const base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8001';
    await fetch(`${base}/api/notifications/mark-all-read/`, { method: 'POST', credentials: 'include' });
    load();
  };

  return (
    <div className="text-white bg-black min-h-screen">
      <PageMaxWidth>
        <div className="flex items-center justify-between py-6">
          <h1 className="text-3xl font-bold">Notifications</h1>
          <button onClick={markAll} className="bg-white text-black px-3 py-2 rounded">Mark all read</button>
        </div>
        {error && <div className="text-red-400">{error}</div>}
        <div className="space-y-3">
          {items.map((n) => (
            <div key={n.id} className={`p-4 rounded ${n.is_read ? 'bg-[#0d1b2a]' : 'bg-[#132764]'}`}>
              <div className="flex items-center justify-between">
                <div className="font-bold">{n.title}</div>
                <div className="text-xs opacity-75">{n.notification_type}</div>
              </div>
              <div className="text-sm mt-1">{n.message}</div>
            </div>
          ))}
          {items.length === 0 && <div>No notifications</div>}
        </div>
      </PageMaxWidth>
    </div>
  );
}




