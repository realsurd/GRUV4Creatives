"use client";
import PageMaxWidth from "@/components/page-max-width";
import Link from "next/link";
import React, { useState } from "react";
import { Auth } from "@/lib/api";
import { TokenStore } from "@/lib/auth";
import { useEffect } from "react";
import { FaArrowRight } from "react-icons/fa6";

const Login = () => {
  return (
    <div className="bg-[url(https://res.cloudinary.com/du153mzwk/image/upload/v1753401691/image_27_1_zd5bj5.png)] w-full bg-cover bg-center bg-no-repeat font-sans min-h-screen flex items-center justify-center p-8 sm:p-20">
      <PageMaxWidth>
        {/* Parent container sets the height */}
        <div className="bg-white flex justify-center max-w-5xl items-center rounded-3xl overflow-hidden mt-10 ml-20">
          {/* Relative container for image and overlay */}
          <div className="relative w-[45%] h-full">
            {/* Main image */}
            <img
              src="https://res.cloudinary.com/du153mzwk/image/upload/v1758621003/Frame_For_Image_1_gvrqri.png"
              alt="lanre"
              className="w-full h-full object-cover"
            />

            {/* Overlay image */}
            <img
              src="https://res.cloudinary.com/du153mzwk/image/upload/v1758587751/Layer_x0020_1_gu2e7f.png"
              alt="overlay"
              className="absolute top-3 left-3 w-12 h-12 object-contain"
            />
          </div>

          {/* Signup box */}
          <div className="bg-white flex flex-col justify-center px-6 text-black w-[55%] h-full rounded-tr-xl rounded-br-xl">
            <div className="p-10">
              <h1 className="text-4xl font-bold text-[#161214] flex justify-center items-center">
                Sign In
              </h1>
              <form id="login-form"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget as HTMLFormElement;
                  const data = new FormData(form);
                  const email = String(data.get("email") || "");
                  const password = String(data.get("password") || "");
                  try {
                    const res = await Auth.login({ email, password });
                    TokenStore.set(res.token);
                    window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Login successful', type: 'success' } }));
                    window.location.href = "/dashboard";
                  } catch (err: any) {
                    window.dispatchEvent(new CustomEvent('toast', { detail: { message: 'Login failed', type: 'error' } }));
                  }
                }}
              >
                <div className="space-y-12">
                  <div className="border-b border-white/10 pb-12">
                    <div className="mt-10 flex flex-col w-full space-y-8">
                      <input
                        id="email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="Email Address"
                        className="block w-full rounded-md px-3 py-1.5 placeholder:text-[#898989] placeholder:text-sm border border-[#E8E8E8] shadow-sm"
                      />

                      <input
                        id="password"
                        type="password"
                        name="password"
                        autoComplete="new-password"
                        placeholder="Password"
                        className="block w-full rounded-md px-3 py-1.5 placeholder:text-[#898989] placeholder:text-sm border border-[#E8E8E8] shadow-sm"
                      />
                    </div>

                    <div className="text-[#898989] text-sm mt-1 flex justify-end italic">
                      <Link
                        href="/reset-password"
                        className=" text-[#161214] cursor-pointer"
                      >
                        <span className="text-[#6c6b6bad]">Reset Password</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </form>

              <label className="inline-flex items-center space-x-2 cursor-pointer text-sm mt-4">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded-sm border-gray-300 focus:ring-2 focus:ring-[#0DE1CF] focus:ring-offset-1"
                />
                <span className="select-none text-[#898989]">
                  Accept Terms & Condition
                </span>
              </label>

              <div className="mt-6">
                <button form="login-form" type="submit" className="w-full p-3 rounded-md bg-black text-white flex items-center justify-center gap-2">
                  Login
                  <span>
                    <FaArrowRight />
                  </span>
                </button>

                <div className="mt-5 font-bold">
                  <p className="w-full p-3 rounded-md text-[#03030373] items-center text-center text-sm">
                    <Link
                      href="/signup"
                      className="text-[#6c6b6bad] cursor-pointer"
                    >
                      Sign Up
                    </Link>{" "}
                    <span className="text-[#161214]">To Create An Account</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageMaxWidth>
    </div>
  );
};

export default Login;
