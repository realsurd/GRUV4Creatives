import React from "react";
import PageMaxWidth from "../page-max-width";

const AboutUs = () => {
  return (
    <div className="relative text-white bg-[url(https://res.cloudinary.com/du153mzwk/image/upload/v1753317177/image_27_m4fo7a.png)] bg-cover bg-center bg-no-repeat">
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#0DE8E4]/6 pointer-events-none z-0" />

      <PageMaxWidth>
        <div className="relative z-10 flex flex-col justify-center items-center mx-3 my-10">
          <div className="relative w-[800px] h-[459px]">
            <img
              src="https://res.cloudinary.com/du153mzwk/image/upload/v1753317633/Screenshot_2025-07-06_at_02-31-55_GRUV4Creatives_1_oseccb.png"
              alt="About-picture"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-[-20px] left-1/2 transform -translate-x-1/2 bg-[#0DE8E4] px-10 py-3 text-white text-xl font-bold">
              About us
            </div>
          </div>

          <div className="mx-[150px] my-5 font-bold text-center text-[#0DE8E4] text-[40px]">
            Empowering Creatives, Building Communities & Shaping the Future of
            Entertainment
          </div>
          <div className="w-[800px] leading-[2] text-lg text-white mt-5">
            At GRUV4Creatives, we are driven by a vision: to provide a
            comprehensive community service that supports creatives across the
            globe. Born from the initiative of Gruvly Music Ltd in the UK, our
            mission is to empower music artists, visual artists, producers,
            managers, content creators, and entertainment professionals to
            thrive in their careers. Whether you’re a seasoned pro or just
            starting, we’ve got your back. From contract advice to project
            funding, we are here to help creatives at every stage of their
            journey.
          </div>

          <div className=" text-[#0DE6E0] border-2 border-[#0DE6E0] p-2 mt-5 font-bold ">
            Read More
          </div>
        </div>
      </PageMaxWidth>
    </div>
  );
};

export default AboutUs;
