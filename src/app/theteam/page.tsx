import PageMaxWidth from "@/components/page-max-width";
import React from "react";

const Theteam = () => {
  return (
    <div className="font-poppins w-full min-h-screen bg-[#010B16]">
      {/* First background image section */}
      <div className="w-full bg-[url('https://res.cloudinary.com/du153mzwk/image/upload/v1753744576/Image_fx_5_1_n4viyb.png')] bg-cover bg-center bg-no-repeat">
        <div className="p-35 w-full font-bold text-[#0DE8E4] text-2xl flex flex-col items-center justify-center ">
          <h1 className="text-[80px] font-extrabold">SERVICES</h1>
          <p className="font-bold px-8 py-2">EMPOWERING CREATIVES</p>
        </div>
      </div>

      <PageMaxWidth>
        <div className="full bg-"></div>
      </PageMaxWidth>
    </div>
  );
};

export default Theteam;
