import Latestblogs from "../ui/blogs/latest-blogs";
import Image from "next/image";
export default function Blogs() {
  return (
    <div className="">
      {/* about container */}
      <div className="w-full h-[457px] bg-gray-200  flex justify-center items-center">
        <div className="text-center">
          <h1 className="md:text-[54px] max-md:text-[40px] Montserrat font-extrabold text-[#022360]">
            Our Blogs
          </h1>
          <p className="md:text-[22px] max-md:text-[15px] poppins-regular text-[#000000CC]">
            If you’re seeking to optimize your processes, enhance your impact,
            or overcome specific
            <br /> obstacles, we provide the resources and support to turn your
            challenges into opportunities. Let’s <br /> solve it together.
          </p>
        </div>
      </div>

      {/* blogs container */}
      <h2 className="text-3xl md:text-4xl font-extrabold text-center text-[#022360] pt-10">
        Explore our latest blogs
      </h2>
      <Latestblogs />
    
      <div className="flex space-x-2 justify-center py-10 items-center">
        {/* Page 1 */}
        <button className="w-[41px] cursor-pointer h-[38px] border rounded-md bg-blue-900 text-white">
          1
        </button>

        {/* Page 2 */}
        <button className="w-[41px] h-[38px] cursor-pointer border border-[#BABABA] rounded-md bg-white text-blue-900">
          2
        </button>

        {/* Ellipsis */}
        <span className="w-[41px] h-[38px] justify-center flex items-center border border-[#BABABA] cursor-pointer rounded-md bg-white text-blue-900">
          ...
        </span>

        {/* Last Page */}
        <button className="w-[41px] h-[38px] cursor-pointer border border-[#BABABA] rounded-md bg-white text-blue-900">
          10
        </button>

        {/* Next Button */}
        <button className="w-[41px] justify-center h-[38px] border border-[#BABABA] cursor-pointer rounded-md bg-white text-blue-900 flex items-center">
          <Image
            src="/images/pagisationArrow.svg"
            width={20}
            height={20}
            alt="Arrow Right"
          />
        </button>
      </div>
    </div>
  );
}
