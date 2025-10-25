import Link from 'next/link';
import React from 'react';

const HomeHero = () => {
  return (
    <div className="font-poppons relative w-full min-h-screen bg-[url('https://res.cloudinary.com/du153mzwk/image/upload/v1753221353/Image_fx_3_1_xwq4am.png')] bg-cover bg-center bg-no-repeat flex items-center justify-center pt-32">
      <div className="pt-40 text-center text-white">
        <h1 className="font-extrabold text-[82px] leading-[1.1]">WELCOME TO</h1>
        <p className="font-extrabold text-[82px] text-[#43C0FF] leading-[1.1]">
          GRUV4CREATIVES
        </p>
        <div className="mt-6">
          <Link href={'/login'} className="cursor-pointer px-8 py-1 font-bold bg-white text-[#132764] text-xl rounded-md">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomeHero;
