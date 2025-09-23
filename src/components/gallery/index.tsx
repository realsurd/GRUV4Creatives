import React from "react";

const Gallery = () => {
  return (
    <div className="bg-white p-10 flex flex-col justify-center items-center">
      <div className="text-[#AAAAAA]">Gallery</div>
      <div className="text-[#132764] font-bold text-[30px]">
        PHOTOS & VIDEOS
      </div>

      <div className="border-2 border-[#132764]  px-3 py-1 rounded-3xl">
        <div className="flex justify-center items-center gap-2">
          <div className="text-white bg-[#132764] px-5 py-1 rounded-3xl">
            {" "}
            PHOTOS
          </div>

          <div className="text-[#132764]">VIDEOS</div>
        </div>
      </div>

      <div className="mt-10">
        <img
          src="https://res.cloudinary.com/du153mzwk/image/upload/v1756163052/image_26_sdvej8.png"
          alt="gallery"
          className="w-5xl h-auto"
        />
      </div>
    </div>
  );
};

export default Gallery;
