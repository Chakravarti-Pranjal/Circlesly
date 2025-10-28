"use client";
import Image from "next/image";

export default function NoJobsAvailable() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      {/* Image */}
      <Image
        src="/images/nojobs.png"
        alt="No Jobs Available"
        width={340}
        height={340}
        className="mb-6"
      />

      {/* Title */}
      <h2 className="text-[48px] poppins-semibold text-[#000000]">
        We’re Sorry!
      </h2>

      {/* Subtitle */}
      <p className="text-[32px] text-[#0000004D] opacity-85 poppins-reguler mt-2">
        Unfortunately, there are no jobs available
      </p>
    </div>
  );
}
