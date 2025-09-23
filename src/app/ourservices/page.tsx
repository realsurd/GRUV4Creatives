import PageMaxWidth from "@/components/page-max-width";
import UpcomingEvent from "@/components/upcoming-event/white";
import React from "react";

const OurServices = () => {
  return (
    <>
      <div className="font-poppins w-full min-h-screen bg-[#010B16]">
        {/* First background image section */}
        <div className="w-full bg-[url('https://res.cloudinary.com/du153mzwk/image/upload/v1753744576/Image_fx_5_1_n4viyb.png')] bg-cover bg-center bg-no-repeat">
          <div className="p-35 w-full font-bold text-[#0DE8E4] text-2xl flex flex-col items-center justify-center ">
            <h1 className="text-[80px] font-extrabold">SERVICES</h1>
            <p className="font-bold px-8 py-2">EMPOWERING CREATIVES</p>
          </div>
        </div>

        <div className="w-full min-h-[70vh] relative">
          {/* Background with white overlay for brightness */}
          <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/du153mzwk/image/upload/v1753401691/image_27_1_zd5bj5.png')] bg-cover bg-center bg-no-repeat">
            <div className="absolute inset-0 bg-white/5"></div>{" "}
            {/* White overlay with 30% opacity */}
          </div>

          <PageMaxWidth>
            <div className="relative z-10 pt-15 w-full flex justify-between items-center mx-15">
              {/* Image container now on the right side */}
              <div className="relative w-[280px] h-[350px]">
                {/* Border image */}
                <img
                  src="https://res.cloudinary.com/du153mzwk/image/upload/v1753744899/bc16e56dc8c4a535b7abc3053004ddaebcea17bf_hnq9vn.png"
                  alt="decorative border"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* New image positioned to the right */}
                <img
                  src="https://res.cloudinary.com/du153mzwk/image/upload/v1753744877/Rectangle_47_upvozn.png"
                  alt="creative services"
                  className="absolute -bottom-8 -right-8 w-[200px]"
                />
              </div>

              {/* Text content - moved to left side */}
              <div className="w-[50%] flex flex-col gap-4">
                <h1 className="font-extrabold text-[30px] text-[#0DE8E4]">
                  At GRUV4Creatives, we provide a comprehensive range of
                  services designed to help creatives thrive in their careers.
                </h1>
                <p className="text-white text-[15px]">
                  Whether you're a musician, visual artist, producer, or content
                  creator, our solutions are tailored to meet your needs. We
                  offer legal support through entertainment lawyers who assist
                  with contract negotiations, ensuring you avoid scams and
                  unfair deals. We're also launching a crowdfunding platform to
                  help creatives fund their projects. Additionally, we provide
                  digital marketing solutions, designed to help you grow your
                  online presence and connect with your audience.
                </p>
              </div>
            </div>
          </PageMaxWidth>
        </div>
      </div>
      <div className="flex flex-col w-full mt-10 px-10 my-5">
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
        <div className="text-white leading-[2] text-lg mt-10 mx-70">
          We aspire to create a global network of creatives, starting from the
          streets of Lagos to Harare, Johannesburg, Swansea, and New York City,
          and expanding to every corner of the world. At GRUV4Creatives, we
          envision a world where every creative has access to the tools,
          support, and professional services they need to flourish in their
          careers. From expert legal advice and marketing solutions to
          crowdfunding opportunities, we aim to provide an all-encompassing
          service that allows creatives to focus on what they do best: creating.
        </div>
      </div>
      <UpcomingEvent />
    </>
  );
};

export default OurServices;
