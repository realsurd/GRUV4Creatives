"use client";
import PageMaxWidth from "@/components/page-max-width";
import React from "react";
import { Auth } from "@/lib/api";

export default function Verify() {
  return (
    <div className="bg-[url(https://res.cloudinary.com/du153mzwk/image/upload/v1753401691/image_27_1_zd5bj5.png)] w-full bg-cover bg-center bg-no-repeat font-sans min-h-screen flex items-center justify-center p-8 sm:p-20">
      <PageMaxWidth>
        <div className="bg-white max-w-xl w-full rounded-xl p-8">
          <h1 className="text-2xl font-bold mb-4">Verify your email</h1>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget as HTMLFormElement);
              const email = String(data.get('email') || '');
              const code = String(data.get('code') || '');
              try {
                await Auth.confirmVerify(email, code);
                window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Email verified successfully', type: 'success' } }));
                window.location.href = '/login?verified=1';
              } catch (err: any) {
                window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Verification failed', type: 'error' } }));
              }
            }}
            className="flex flex-col gap-3"
          >
            <input name="email" type="email" placeholder="Email" className="border p-2" />
            <input name="code" type="text" placeholder="Code" className="border p-2" />
            <button type="submit" className="bg-black text-white p-3 rounded-md">Verify</button>
          </form>
          <div className="mt-6">
            <button
              onClick={async () => {
                const email = prompt('Enter your email to resend code');
                if (!email) return;
                await Auth.requestVerify(email);
                alert('If account exists, a code has been sent');
              }}
              className="text-sm underline"
            >
              Resend code
            </button>
          </div>
        </div>
      </PageMaxWidth>
    </div>
  );
}


