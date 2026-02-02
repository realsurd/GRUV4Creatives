"use client";
import React, { useEffect, useState, Suspense } from 'react';
import { Dashboard } from '@/lib/api';
import PageMaxWidth from '@/components/page-max-width';
import { useSearchParams } from 'next/navigation';

function DashboardContent() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Dashboard.get()
      .then(setData)
      .catch((e) => setError(String(e?.message || e)));
  }, []);

  const params = useSearchParams();
  const loginOk = params.get('login');
  useEffect(() => {
    if (loginOk === 'success') {
      // show success toast once
      const el = document.createElement('div');
      // Use window event to communicate with ToastProvider
      const ev = new CustomEvent('toast', { detail: { message: 'Welcome back!', type: 'success' } });
      window.dispatchEvent(ev);
    }
  }, [loginOk]);

  return (
    <div className="text-white min-h-screen bg-black">
      <PageMaxWidth>
        <h1 className="text-3xl font-bold py-6">Dashboard</h1>
        {error && <div className="text-red-400">{error}</div>}
        {!data && !error && <div>Loading...</div>}
        {data && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#132764] p-4 rounded">
              <h2 className="font-bold mb-2">Profile</h2>
              <pre className="text-sm whitespace-pre-wrap">{JSON.stringify(data.user_profile, null, 2)}</pre>
            </div>
            <div className="bg-[#132764] p-4 rounded">
              <h2 className="font-bold mb-2">Subscription</h2>
              <pre className="text-sm whitespace-pre-wrap">{JSON.stringify(data.subscription, null, 2)}</pre>
            </div>
            <div className="bg-[#132764] p-4 rounded md:col-span-2">
              <h2 className="font-bold mb-2">Notifications</h2>
              <pre className="text-sm whitespace-pre-wrap">{JSON.stringify(data.notifications?.recent, null, 2)}</pre>
            </div>
          </div>
        )}
      </PageMaxWidth>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="text-white min-h-screen bg-black flex items-center justify-center">Loading...</div>}>
      <DashboardContent />
    </Suspense>
  );
}


