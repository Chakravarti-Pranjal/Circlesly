"use client";
import Image from "next/image";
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

export default function Latestblogs() {
  const router = useRouter();
  return (
    <div className="bg-white py-5 px-6 md:px-16">
      {/* Swiper Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
        {blogs.map((blog) => (
          <Link href={`/blogs/${blog.id}`} key={blog.id} className="cursor-pointer">
            <div className="bg-white shadow-md rounded-lg  overflow-hidden">
              <Image
                src={blog.img}
                alt="Blog Image"
                width={400}
                height={250}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-[20px] poppins-semibold text-[#022360] leading-[26px]">
                  {blog.title}
                </h3>
                <p className=" text-[18px] poppins-regular-italic text-[#A3A3A3] mt-1">
                  {blog.desc}
                </p>
                <p className="text-[18px] text-[#A3A3A3] poppins-regular mt-2 mb-2">
                  Posted on {blog.date}
                </p>
                <button className="group gap-x-3 flex justify-center items-center bg-[#022360] cursor-pointer text-white w-[178px] h-[58px] rounded-[5px] text-[14px] poppins-semibold hover:bg-[#011A47] transition">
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
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
