"use client";

import React, { useEffect, useState } from "react";
import PageMaxWidth from "@/components/page-max-width";
const UpcomingEvent = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const targetDate = new Date("2025-08-28T00:00:00").getTime(); // Ultra Miami 2025

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white w-full p-10">
      <PageMaxWidth>
        <div className="flex justify-between items-center flex-wrap gap-y-8">
          <div className="text-[#132764] pt-10 font-bold">
            <p className="text-sm">UPCOMING EVENT</p>
            <h1 className="text-lg">ULTRA MIAMI 2025 STARTS IN:</h1>
          </div>

          <div className="flex items-center justify-center gap-5">
            {[
              { label: "Days", value: timeLeft.days },
              { label: "Hours", value: timeLeft.hours },
              { label: "Minutes", value: timeLeft.minutes },
              { label: "Seconds", value: timeLeft.seconds },
            ].map(({ label, value }, idx) => (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center mt-2">
                  <div className="p-5 bg-[#132764] text-white font-bold text-2xl">
                    {value}
                  </div>
                  <div className="pt-1 font-black text-[#132764]">{label}</div>
                </div>
                {idx < 3 && (
                  <div className="flex items-center justify-center h-full">
                    <h1 className="text-[#132764] text-3xl font-bold leading-none">
                      :
                    </h1>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="px-10">
            <button className="cursor-pointer bg-[#FF01AA] text-white px-8 py-3 rounded-2xl font-bold">
              BUY TICKETS
            </button>
          </div>
        </div>
      </PageMaxWidth>
    </div>
  );
};

export default UpcomingEvent;
