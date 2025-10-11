"use client";

import React from "react";
import Link from "next/link";
import PageMaxWidth from "../page-max-width";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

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
          {[
            { href: "/", label: "Home" },
            { href: "/about", label: "About" },
            { href: "/ourservices", label: "Services" },
            // { href: "/theteam", label: "The Team" },
            {
              href: "/useprofessionalservices",
              label: "Use Professional Services",
            },
            // { href: "/community", label: "Join The Community" },
            { href: "/blogs", label: "Blogs" },
            { href: "/chat", label: "Messages" },
            { href: "/notifications", label: "Notifications" },
            // { href: "/contact", label: "Contact" },``
            { href: "/login", label: "Login" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`hover:underline ${
                pathname === href ? "text-[#FF8800]" : ""
              }`}
            >
              {label === "Login" ? (
                <button className="flex justify-center items-center pl-4 pr-4 rounded-lg bg-[#BDE9FF33]">
                  {label}
                </button>
              ) : (
                label
              )}
            </Link>
          ))}
        </div>
      </nav>
    </PageMaxWidth>
  );
};

export default Navbar;
