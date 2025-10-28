"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";

export default function StudentsSlider() {
  const testimonials = [
    {
      id: 1,
      name: "Rick Wright",
      role: "Executive Engineer",
      image: "/images/studentBg.svg",
      rating: "/images/rating.svg",
      review:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
    },
    {
      id: 2,
      name: "Rick Wright",
      role: "Executive Engineer",
      image: "/images/studentBg.svg",
      rating: "/images/rating.svg",
      review:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
    },
    {
      id: 3,
      name: "Rick Wright",
      role: "Executive Engineer",
      image: "/images/studentBg.svg",
      rating: "/images/rating.svg",
      review:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.",
    },
  ];

  return (
    <div className="bg-gradient-to-r from-[#022360]/60 via-white to-blue-200 py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 md:px-12">
        {/* Header */}
        <div className="text-center pb-10">
          <h1 className="text-[18px] sm:text-[22px] uppercase poppins-medium text-[#022360]">
            Our Testimonial
          </h1>
          <p className="font-extrabold Montserrat text-black text-[32px] sm:text-[42px] leading-tight">
            What our <span className="text-[#022360]">students</span> say about
            us?
          </p>
        </div>

        {/* Swiper Slider */}
        <div className="relative">
          <Swiper
            modules={[Autoplay, Navigation]}
            navigation={{
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            }}
            spaceBetween={20}
            loop={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              0: { slidesPerView: 1 },
              320: { slidesPerView: 1 },
              640: { slidesPerView: 1 },
              1024: { slidesPerView: 2 },
            }}
            className="relative "
          >
            {testimonials.map((item) => (
              <SwiperSlide
                key={item.id}
                className="relative flex  justify-center"
              >
                {/* User Image */}
                <div className="absolute z-20  left-1/2  transform -translate-x-1/2 bg-white rounded-full p-2 shadow-md">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="rounded-full"
                  />
                </div>

                {/* Testimonial Card */}
                <div className="relative w-full max-md:w-full mt-10 border border-[#cccc]   xl:w-[540px] bg-white shadow-xl h-[320px] rounded-[10px] flex flex-col justify-center items-center text-center px-6 sm:px-8 pt-16">
                  <div className="flex justify-center absolute max-md:top-[60px] md:top-[70px]">
                    <Image
                      src={item.rating}
                      alt={item.name}
                      width={114}
                      height={22}
                    />
                  </div>
                  <p className="text-[16px] poppins-reguler  sm:text-[18px] text-[#000000]">
                    {item.review}
                  </p>
                  <h3 className="text-[26px] sm:text-[22px] font-extrabold Montserrat text-[#022360] mt-4">
                    {item.name}
                  </h3>
                  <p className="text-[#000000] opacity-85 text-[12px] poppins-medium">
                    {item.role}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons */}
          <button className="swiper-button-prev group absolute  bg-white shadow-lg rounded-full w-[60px] h-[60px] sm:w-[50px] sm:h-[50px] flex items-center justify-center hover:bg-[#4C40F7] transition z-50">
            <Image
              src={"/images/left.png"}
              width={20}
              height={20}
              alt="Prev"
              className="transition duration-300 group-hover:invert group-hover:brightness-0"
            />
          </button>

          <button className="swiper-button-next group absolute  bg-white shadow-lg rounded-full w-[60px] h-[60px] sm:w-[50px] sm:h-[50px] flex items-center justify-center hover:bg-[#4C40F7] transition z-50">
            <Image
              src={"/images/right.png"}
              width={20}
              height={20}
              alt="Next"
              className="transition duration-300 group-hover:invert group-hover:brightness-0"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
