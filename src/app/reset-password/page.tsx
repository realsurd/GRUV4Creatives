"use client";
import PageMaxWidth from "@/components/page-max-width";
import Link from "next/link";
import React from "react";
import { Auth } from "@/lib/api";
import { FaArrowRight } from "react-icons/fa6";

const ResetPassword = () => {
  return (
    <div className="bg-[url(https://res.cloudinary.com/du153mzwk/image/upload/v1753401691/image_27_1_zd5bj5.png)] w-full bg-cover bg-center bg-no-repeat font-sans min-h-screen flex items-center justify-center p-8 sm:p-20">
      <PageMaxWidth>
        {/* Parent container sets the height */}
        <div className="bg-white flex justify-center max-w-5xl items-center rounded-3xl overflow-hidden mt-10 ml-20">
          {/* Relative container for image and overlay */}
          <div className="relative w-[45%] h-full">
            {/* Main image */}
            <img
              src="https://res.cloudinary.com/du153mzwk/image/upload/v1758623830/Frame_For_Image_2_x5rv1i.png"
              alt="reset-password"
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
                Reset Password{" "}
              </h1>
              <p className="text-[#898989] text-sm">
                The Verification email will be sent to the mailbox. Please check
                it.
              </p>
              <form id="reset-form"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget as HTMLFormElement;
                  const data = new FormData(form);
                  const email = String(data.get("email") || "");
                  const code = String(data.get("verification-code") || "");
                  const password = String(data.get("password") || "");
                  try {
                    await Auth.reset(email, code, password);
                    window.location.href = "/login";
                  } catch (err: any) {
                    alert(err?.message || "Failed");
                  }
                }}
              >
                <div className="space-y-12">
                  <div className="border-b border-white/10 pb-12">
                    <div className="mt-10 flex flex-col w-full space-y-6">
                      <input
                        id="email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="Email Address"
                        className="block w-full rounded-md px-3 py-1.5 placeholder:text-[#898989] placeholder:text-sm border border-[#E8E8E8] shadow-sm"
                      />
                      <input
                        id="verification-code"
                        type="number"
                        name="verification-code"
                        autoComplete="verification-code"
                        placeholder="Verification Code"
                        className="block w-full rounded-md px-3 py-1.5 placeholder:text-[#898989] placeholder:text-sm border border-[#E8E8E8] shadow-lg"
                      />

                      <input
                        id="password"
                        type="password"
                        name="password"
                        autoComplete="new-password"
                        placeholder="New Password"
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

              <div className="mt-6">
                <button form="reset-form" type="submit" className="w-full p-3 rounded-md bg-black text-white flex items-center justify-center gap-2">
                  Reset
                  <span>
                    <FaArrowRight />
                  </span>
                </button>

                <div className="mt-2 font-bold">
                  <p className="w-full p-3 rounded-md items-center text-center text-sm">
                    Back To{" "}
                    <Link
                      href="/login"
                      className=" text-[#161214] cursor-pointer"
                    >
                      <span className="text-[#6c6b6bad]">Login</span>
                    </Link>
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

export default ResetPassword;
