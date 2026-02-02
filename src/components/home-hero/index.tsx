"use client";

import React, { useState } from "react";
import { Waitlist } from "@/lib/api";

const HomeHero = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  return (
    <div className="font-poppons relative w-full min-h-screen bg-[url('https://res.cloudinary.com/du153mzwk/image/upload/v1753221353/Image_fx_3_1_xwq4am.png')] bg-cover bg-center bg-no-repeat flex items-center justify-center pt-32">
      <div className="pt-40 text-center text-white">
        <h1 className="font-extrabold text-[82px] leading-[1.1]">WELCOME TO</h1>
        <p className="font-extrabold text-[82px] text-[#43C0FF] leading-[1.1]">
          GRUV4CREATIVES
        </p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="text-lg font-semibold text-white/90">Join our waitlist</div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!email.trim()) return;
              try {
                setLoading(true);
                const res = await Waitlist.join(email.trim());
                window.dispatchEvent(
                  new CustomEvent("toast", {
                    detail: { message: res.message || "Added to waitlist", type: "success" },
                  })
                );
                setEmail("");
              } catch (err: any) {
                let message = "Failed to join waitlist";
                try {
                  const parsed = JSON.parse(String(err?.message || ""));
                  if (parsed?.email?.[0]) {
                    message = parsed.email[0];
                  } else if (parsed?.message) {
                    message = parsed.message;
                  }
                } catch {
                  // ignore parse errors
                }
                window.dispatchEvent(
                  new CustomEvent("toast", {
                    detail: { message, type: "error" },
                  })
                );
              } finally {
                setLoading(false);
              }
            }}
            className="flex flex-col sm:flex-row items-center gap-3 bg-black/50 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-[320px] max-w-[80vw] px-4 py-2 rounded-md bg-white text-black placeholder:text-gray-500"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="cursor-pointer px-6 py-2 font-bold bg-white text-[#132764] text-lg rounded-md disabled:opacity-60"
            >
              {loading ? "Joining..." : "Join Waitlist"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HomeHero;
