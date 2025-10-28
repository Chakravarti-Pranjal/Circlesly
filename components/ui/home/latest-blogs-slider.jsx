"use client";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import { useRouter } from "next/navigation";
import Link from "next/link";

const blogs = [
  {
    id: 1,
    title: "Lorem ipsum dolor sit consectetur adipiscing elit.",
    desc: "Lorem ipsum dolor sit consectetur adipiscing elit.",
    date: "11 Jan 2024",
    img: "/images/bgSlider.svg",
    path: "/blogs",
  },
  {
    id: 2,
    title: "Lorem ipsum dolor sit consectetur adipiscing elit.",
    desc: "Lorem ipsum dolor sit consectetur adipiscing elit.",
    date: "11 Jan 2024",
    img: "/images/bgSlider.svg",
    path: "/blogs",
  },
  {
    id: 3,
    title: "Lorem ipsum dolor sit consectetur adipiscing elit.",
    desc: "Lorem ipsum dolor sit consectetur adipiscing elit.",
    date: "11 Jan 2024",
    img: "/images/bgSlider.svg",
    path: "/blogs",
  },
  {
    id: 4,
    title: "Lorem ipsum dolor sit consectetur adipiscing elit.",
    desc: "Lorem ipsum dolor sit consectetur adipiscing elit.",
    date: "11 Jan 2024",
    img: "/images/bgSlider.svg",
    path: "/blogs",
  },
  {
    id: 5,
    title: "Lorem ipsum dolor sit consectetur adipiscing elit.",
    desc: "Lorem ipsum dolor sit consectetur adipiscing elit.",
    date: "11 Jan 2024",
    img: "/images/bgSlider.svg",
    path: "/blogs",
  },
  {
    id: 6,
    title: "Lorem ipsum dolor sit consectetur adipiscing elit.",
    desc: "Lorem ipsum dolor sit consectetur adipiscing elit.",
    date: "11 Jan 2024",
    img: "/images/bgSlider.svg",
    path: "/blogs",
  },
];

export default function BlogSlider() {
  const router = useRouter();
  return (
    <div className={`bg-white py-16 px-6 md:px-16 ${router.pathname === "/" ? "bg-gradient-to-b from-white to-red-100" : "bg-white"}`}>
      {/* Swiper Section */}
      <div className="relative max-w-6xl mx-auto">
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          navigation={{ nextEl: ".next-btn", prevEl: ".prev-btn" }}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          modules={[Navigation, Autoplay]}
          className="pb-10"
        >
          {blogs.map((blog) => (
            <SwiperSlide key={blog.id} className="p-4">
              <Link
                href={`blogs/${blog.id}`}
                className="bg-white shadow-md rounded-lg  overflow-hidden"
              >
                <Image
                  src={blog.img}
                  alt="Blog Image"
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-[20px] poppins-semibold text-[#022360]">
                    {blog.title}
                  </h3>
                  <p className="text-[#A3A3A3] poppins-regular text-[18px] ">
                    {blog.desc}
                  </p>
                  <p className="text-[#A3A3A3] poppins-regular mb-2 text-[18px] ">
                    Posted on {blog.date}
                  </p>
                  <button
                    onClick={(e) => {
                      router.push("/blogs");
                    }}
                    className="group gap-x-3 flex justify-center items-center bg-[#022360] cursor-pointer text-white w-[178px] h-[58px] rounded-[5px] text-[14px] poppins-semibold hover:bg-[#011A47] transition"
                  >
                    Learn more
                    <Image
                      src="/images/arrow.svg"
                      width={17}
                      height={17}
                      alt="Arrow Right"
                      className="transform transition-transform duration-300 group-hover:translate-x-20"
                    />
                  </button>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Arrows (Fixed) */}
        <button className="prev-btn group absolute duration-300 top-30 transform -translate-y-1/2 bg-white shadow-xl rounded-full md:w-[60px] md:h-[60px] max-md:w-[30px] max-md-h-[30px] flex items-center justify-center hover:bg-[#4C40F7] transition ">
          <Image
            src={"/images/right.png"}
            width={30}
            height={30}
            alt="Prev"
            className="transition duration-300 group-hover:invert group-hover:brightness-0"
          />
        </button>

        <button className="next-btn group absolute duration-300 top-30 transform -translate-y-1/2 bg-white shadow-xl rounded-full md:w-[60px] md:h-[60px] max-md:w-[30px] max-md-h-[30px] flex items-center justify-center hover:bg-[#4C40F7] transition ">
          <Image
            src={"/images/left.png"}
            width={30}
            height={30}
            alt="Next"
            className="transition duration-300 group-hover:invert group-hover:brightness-0"
          />
        </button>
      </div>

      {/* View More Button */}
      <div className={`justify-center mt-8 ${router.pathname === "/" ? "flex" : "hidden"}`}>
        <button
          onClick={() => router.push("/blogs")}
          className="border group cursor-pointer gap-x-4 overflow-hidden flex justify-center items-center border-[#022360] text-[#022360] px-6 py-3 rounded-md hover:bg-[#022360] hover:text-white transition"
        >
          View More
          <Image
            src="/images/arrowButton.png"
            width={17}
            height={17}
            alt="Arrow Right"
            className="transform transition-transform duration-500 group-hover:translate-x-20 group-hover:invert"
          />
        </button>
      </div>
    </div>
  );
}
