"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import PageMaxWidth from "../page-max-width";
import { usePathname, useRouter } from "next/navigation";
import { Auth } from "@/lib/api";

const Navbar = () => {
  const pathname = usePathname();
  const isLoggedIn = window.localStorage.getItem("auth_token");
  const router = useRouter();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/ourservices", label: "Services" },
    { href: "/useprofessionalservices", label: "Use Professional Services" },
    { href: "/blogs", label: "Blogs" },
    { href: "/chat", label: "Messages" },
    { href: "/notifications", label: "Notifications" },
  ];

  const handleLogout = () => {

    Auth.logout();
    // Redirect user
    localStorage.removeItem("auth_token");
    router.push("/login");
  };

  return (
    <PageMaxWidth>
      <nav className="z-50 absolute top-0 left-0 w-full flex items-center justify-center gap-50 px-8 py-4 font-poppins text-white bg-transparent">
        <Link href="/">
          <img
            src="https://res.cloudinary.com/du153mzwk/image/upload/v1752704831/Layer_x0020_1_amj8bj.png"
            alt="logo"
            width="103px"
          />
        </Link>
        <div className="flex gap-8 items-center">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`hover:underline ${
                pathname === href ? "text-[#FF8800]" : ""
              }`}
            >
              {label}
            </Link>
          ))}
          {/* LOGIN / LOGOUT BUTTON */}
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="flex justify-center items-center pl-4 pr-4 rounded-lg bg-[#FF6B6B33] hover:bg-[#FF6B6B55]"
            >
              Logout
            </button>
          ) : (
            <Link href="/login">
              <button className="flex justify-center items-center pl-4 pr-4 rounded-lg bg-[#BDE9FF33] hover:bg-[#BDE9FF55]">
                Login
              </button>
            </Link>
          )}
        </div>
      </nav>
    </PageMaxWidth>
  );
};

export default Navbar;
