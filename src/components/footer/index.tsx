import React from "react";
import PageMaxWidth from "../page-max-width";
import Link from "next/link";
import { FaInstagram } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import { FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <PageMaxWidth>
      <div className="flex flex-col items-center px-8 py-4 text-white text-lg font-poppins">
        <Link href="/">
          <img
            src="https://res.cloudinary.com/du153mzwk/image/upload/v1752704831/Layer_x0020_1_amj8bj.png"
            alt="logo"
            width="120px"
          />
        </Link>
        <p className="text-[#0DE8E4] mt-4">
          Reach out to us through any of these support channels
        </p>

        <div className="flex justify-between items-center w-full mt-8">
          <div className="flex gap-20">
            <div className="flex flex-col">
              <h1>Hotline</h1>
              <p>000-000-0000</p>
            </div>
            <div className="flex flex-col">
              <h1>Email:</h1>
              <p>gruvlymusic@gmail.com</p>
            </div>
            <div className="flex flex-col">
              <h1>Office:</h1>
              <p>265, Gwynedd Avenue Cockett Road, Swansea, Wales.</p>
            </div>
            <div className="flex flex-col">
              <h1>Connect with us</h1>
              <div className="flex gap-4 mt-2 text-2xl">
                <FaInstagram />
                <CiFacebook />
                <FaTiktok />
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center px-8 py-4 w-full text-white text-lg border-b-2 border-white" />

        <p>Copy Right 2025 | All rights reserved | Powered by Gruvlycreative</p>
      </div>
    </PageMaxWidth>
  );
};

export default Footer;
