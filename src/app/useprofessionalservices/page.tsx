import PageMaxWidth from "@/components/page-max-width";
import React from "react";
import { professionals } from "./data/professionals";

const ProfessionalServices = () => {
  return (
    <div className="font-poppins w-full min-h-screen bg-[#010B16]">
      {/* First background image section */}
      <div className="w-full bg-[url('https://res.cloudinary.com/du153mzwk/image/upload/v1753923043/Image_fx_11_1_i1u5q8.png')] bg-cover bg-center bg-no-repeat">
        <div className="p-35 w-full font-bold text-[#0DE8E4] text-2xl flex flex-col items-center justify-center ">
          <h1 className="text-[50px] font-bold">USE PROFESSIONAL SERVICES</h1>
          <p className="font-bold px-8 py-2">EMPOWERING CREATIVES</p>
        </div>
      </div>

      <div className="w-full">
        <PageMaxWidth>
          <div className="px-35 mt-10">
            <div className="text-[#0DE8E4] font-extrabold text-center text-[33px]">
              At GRUV4CREATIVES, WE CONNECT YOU WITH INDUSTRY PROFESSIONALS WHO
              ARE DEDICATED TO SUPPORTING YOUR JOURNEY.
            </div>
            <div className="mt-2 text-white leading-[2] text-[18px] w-full">
              Our curated network of experts ranging from entertainment lawyers
              to accountants and producers is here to provide tailored
              solutions, ensuring you have the resources you need to succeed and
              avoid common pitfalls in the entertainment world. Our
              entertainment lawyers offer invaluable assistance in contract
              negotiations, helping you secure fair deals and avoid scams.
            </div>
          </div>
        </PageMaxWidth>

        <div className="bg-black w-full mt-10 px-10 my-5">
          <div className=" text-[#0DE8E4] text-center text-[25px] top-0">
            OUR EXPERTISE
          </div>
          <div className="w-full flex items-center justify-center gap-8 mt-5">
            <div className="w-[2px] h-20 bg-white rounded-md" />
            <img
              src="https://res.cloudinary.com/du153mzwk/image/upload/v1753740184/Frame_6_agchrb.png"
              alt="expertise"
              width="1000px"
            />
            <div className="w-[2px] h-20 bg-white rounded-md" />
          </div>
        </div>
        <PageMaxWidth>
          <div className="px-35 my-10">
            <div className="text-[#0DE8E4] font-extrabold text-center  text-[30px]">
              OUR VISION
            </div>
            <div className="text-white leading-[3] text-lg w-full">
              We aspire to create a global network of creatives, starting from
              the streets of Lagos to Harare, Johannesburg, Swansea, and New
              York City, and expanding to every corner of the world. At
              GRUV4Creatives, we envision a world where every creative has
              access to the tools, support, and professional services they need
              to flourish in their careers. From expert legal advice and
              marketing solutions to crowdfunding opportunities, we aim to
              provide an all-encompassing service that allows creatives to focus
              on what they do best: creating.
            </div>
          </div>
        </PageMaxWidth>
      </div>
      <div className="flex flex-col items-center text-center p-5 bg-[#000]">
        <div className="border-4 border-[#0DE1CF] text-[#0DE1CF] text-2xl p-2 font-bold">
          Meet Our Professionals
        </div>

        {/* professionals section */}
        <div className="w-full flex flex-col px-40 py-10">
          {professionals.map((pro, index) => (
            <div
              key={pro.id}
              className="relative shadow-lg text-white flex flex-col md:flex-row justify-between items-center h-auto md:h-[350px] overflow-hidden"
              style={{
                backgroundImage: `url(https://res.cloudinary.com/du153mzwk/image/upload/v1754393050/Rectangle_50_pbrtba.png)`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-[#132764]/10" />

              {/* Content wrapper */}
              <div
                className={`relative z-10 flex flex-col md:flex-row justify-between items-center w-full p-6 gap-2 ${
                  index % 2 !== 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Professional image container */}
                <div className="relative w-[200px] h-[280px] bg-black">
                  <img
                    src={pro.photo}
                    alt={pro.name}
                    className="h-[250px] absolute -bottom-2 -right-10 w-full"
                  />
                </div>

                {/* Professional details */}
                <div className="flex flex-col justify-center items-start  md:text-left h-full">
                  <h3 className="text-4xl font-bold text-[#0DE1CF]">
                    {pro.name}
                  </h3>
                  <p className="text-lg italic">{pro.role}</p>
                  <p className="mt-4 text-sm leading-[2] max-w-[700px]">
                    {pro.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalServices;
