"use client";
import PageMaxWidth from "@/components/page-max-width";
import Link from "next/link";
import React, { useState } from "react";
import { Auth } from "@/lib/api";

const SignUp = () => {
  return (
    <div className="bg-[url(https://res.cloudinary.com/du153mzwk/image/upload/v1753401691/image_27_1_zd5bj5.png)] w-full bg-cover bg-center bg-no-repeat font-sans min-h-screen flex items-center justify-center p-8 sm:p-20">
      <PageMaxWidth>
        <div className="bg-white flex justify-center max-w-5xl items-center rounded-3xl overflow-hidden mt-10 ml-20">
          {/* Relative container for image and overlay */}
          <div className="relative w-[47%] h-full">
            {/* Main image */}
            <img
              src="https://res.cloudinary.com/du153mzwk/image/upload/v1758583884/Frame_For_Image_dtijja.png"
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
          <div className="bg-white flex flex-col justify-center px-6 text-black w-[55%] rounded-tr-xl  rounded-br-xl">
            <div className="p-10">
              <h1 className="text-4xl font-bold text-[#161214] flex justify-center items-center">
                Sign Up
              </h1>
              <form id="signup-form"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget as HTMLFormElement;
                  const data = new FormData(form);
                  const email = String(data.get("email") || "");
                  const password = String(data.get("password") || "");
                  const first_name = String(data.get("first-name") || "");
                  const last_name = String(data.get("last-name") || "");
                  try {
                    await Auth.register({
                      email,
                      password,
                      password_confirm: password,
                      first_name,
                      last_name,
                      username: email.split("@")[0],
                    });
                    window.location.href = "/verify";
                  } catch (err: any) {
                    alert(err?.message || "Signup failed");
                  }
                }}
              >
                <div className="space-y-12">
                  <div className="border-b border-white/10 pb-12">
                    <div className="mt-10 flex flex-col w-full space-y-4">
                      <input
                        id="first-name"
                        type="text"
                        name="first-name"
                        autoComplete="given-name"
                        placeholder="First Name"
                        className="block w-full rounded-md px-3 py-1.5 placeholder:text-[#898989] placeholder:text-sm border border-[#E8E8E8] shadow-lg"
                      />

                      <input
                        id="last-name"
                        type="text"
                        name="last-name"
                        autoComplete="family-name"
                        placeholder="Last Name"
                        className="block w-full rounded-md px-3 py-1.5 placeholder:text-[#898989] placeholder:text-sm border border-[#E8E8E8] shadow-sm"
                      />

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

                      <input
                        id="confirm-password"
                        type="password"
                        name="confirm-password"
                        autoComplete="new-password"
                        placeholder="Re-enter Password"
                        className="block w-full rounded-md px-3 py-1.5 placeholder:text-[#898989] placeholder:text-sm border border-[#E8E8E8] shadow-sm"
                      />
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
                <button form="signup-form" className="w-full p-3 rounded-md bg-black text-white items-center" type="submit">
                  Join Us
                </button>

                <div className="mt-5 font-bold">
                  <p className="w-full p-3 rounded-md text-black items-center text-center">
                    Already have an account?{" "}
                    <Link
                      href="/login"
                      className="text-[#6c6b6bad] cursor-pointer"
                    >
                      Sign In
                    </Link>{" "}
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

export default SignUp;
