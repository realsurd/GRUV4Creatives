import PageMaxWidth from "@/components/page-max-width";
import UpcomingEventBlack from "@/components/upcoming-event/black";
import React from "react";

const About = () => {
  return (
    <div className="font-poppins w-full min-h-screen bg-[#010B16]">
      {/* First background image section */}
      <div className="w-full bg-[url('https://res.cloudinary.com/du153mzwk/image/upload/v1753401691/image_27_1_zd5bj5.png')] bg-cover bg-center bg-no-repeat">
        <PageMaxWidth>
          <div className="pt-30 w-[40%] font-bold text-white text-2xl flex flex-col ">
            <h1 className="text-[70px] font-extrabold">ABOUT US</h1>
            <p className="w-[50%] bg-[#FF01AA] text-white rounded-2xl font-bold px-8 py-2">
              WHO ARE WE
            </p>
          </div>

          <div className="pt-15 w-full flex justify-between items-center gap-40">
            <div className="w-[50%] flex flex-col gap-4">
              <h1 className="font-extrabold text-[30px] text-[#0DE8E4]">
                AT GRUV4CREATIVES, WE ARE PASSIONATE ABOUT SUPPORTING CREATIVES
                ACROSS THE GLOBE.
              </h1>
              <p className="text-white text-[15px]">
                Born from Gruvly Music Ltd in the UK, our mission is to build a
                thriving community where music artists, visual artists,
                producers, managers, and content creators can access the
                resources they need to succeed. From providing legal support to
                crowdfunding, our initiative aims to be the go-to platform for
                creative professionals, offering services that help them avoid
                the pitfalls of scams and navigate the complex entertainment
                industry with confidence.
              </p>
            </div>

            <div className="relative border-2 border-[#0DE8E4] w-[280px] h-[350px]">
              <img
                src="https://res.cloudinary.com/du153mzwk/image/upload/v1753401747/Rectangle_41_hpi3n3.png"
                alt="microphone"
                className="absolute -bottom-8 -left-8 w-[250px]"
              />
            </div>
          </div>
        </PageMaxWidth>
      </div>

      {/* Expertise section with dark background */}

      <div className="w-full mt-10 px-10 my-5">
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

      {/* Second background image section */}
      <div className="w-full min-h-[50vh] bg-[url('https://res.cloudinary.com/du153mzwk/image/upload/v1753401691/image_27_1_zd5bj5.png')] bg-cover bg-center bg-no-repeat">
        <div className="p-5">
          <div className="text-[#0DE8E4] font-extrabold text-center  text-[30px]">
            OUR VISION
          </div>
          <div className="text-white leading-[2] text-lg mx-70">
            We aspire to create a global network of creatives, starting from the
            streets of Lagos to Harare, Johannesburg, Swansea, and New York
            City, and expanding to every corner of the world. At GRUV4Creatives,
            we envision a world where every creative has access to the tools,
            support, and professional services they need to flourish in their
            careers. From expert legal advice and marketing solutions to
            crowdfunding opportunities, we aim to provide an all-encompassing
            service that allows creatives to focus on what they do best:
            creating.
          </div>
        </div>
      </div>

      <UpcomingEventBlack />
    </div>
  );
};

export default About;
