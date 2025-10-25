"use client";
import React, { useEffect, useState } from 'react';
import PageMaxWidth from '@/components/page-max-width';
import { Billing } from '@/lib/api';

export default function PaymentPage() {
  const [plans, setPlans] = useState<any[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    Billing.plans().then((p) => {
      // Map into 3-tier display if available
      setPlans(p.slice(0, 3));
      if (p.length) setSelected(p[0].id);
    });
  }, []);

  const subscribe = async () => {
    if (!selected) return;
    try {
      setLoading(true);
      const { url } = await Billing.checkoutRedirect(selected);
      window.location.href = url; // redirect to Stripe Hosted Checkout
    } catch (e: any) {
      window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Subscription failed', type: 'error' } }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-black bg-white min-h-screen">
      <PageMaxWidth>
        <div className="pt-10 pb-4 text-3xl font-extrabold">Subscribe To Our Premium Package</div>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
          <div className="bg-transparent">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((p, idx) => (
                <div key={p.id} className={`rounded-2xl p-6 shadow ${selected === p.id ? 'ring-2 ring-[#FF01AA]' : ''} bg-white/95 text-black`}>
                  <div className="text-sm uppercase text-gray-500">{idx === 0 ? 'Basic' : idx === 1 ? 'Pro' : 'Premium'}</div>
                  <div className="text-4xl font-extrabold my-3">{p.currency}{p.price}</div>
                  <div className="text-sm text-gray-600 mb-3">Billed {p.billing_cycle}</div>
                  <ul className="text-sm list-disc ml-5 space-y-1 mb-5">
                    <li>Access to professionals</li>
                    <li>Exclusive benefits</li>
                    <li>Creative resources</li>
                  </ul>
                  <button onClick={() => { setSelected(p.id); subscribe(); }} className="w-full bg-[#FF01AA] text-white py-2 rounded-2xl">Pay now</button>
                </div>
              ))}
              {plans.length === 0 && <div className="col-span-3">No plans</div>}
            </div>
          </div>
        </div>
      </PageMaxWidth>
    </div>
  );
}


