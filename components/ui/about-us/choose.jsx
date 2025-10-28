import Image from "next/image";
import Link from "next/link";
export default function Choose() {
  return (
    <div>
      <section className="grid max-sm:grid-cols-1 md:grid-cols-2   gap-x-6 p-6 md:p-12 w-full bg-white">
        {/* Left Side: Image */}
        <div
          className=" max-xl:hidden  max-xl:mb-10 bg-center bg-no-repeat items-center relative h-[630px] bg-white"
          style={{ backgroundImage: "url(/images/aboutBg.svg)" }}
        >
          <Image
            src="/images/aboutMan.svg"
            alt="Happy people using a laptop"
            width={683}
            height={600}
            className="absolute -top-20"
          />
        </div>

        {/* Right Side: Content */}
        <div className="flex items-center max-xl:col-span-2">
          <div className="xl:text-left  lg:text-center">
            <h2 className="text-[25px] md:text-[34px] font-extrabold Montserrat text-[#022360] mb-[18px">
              Why Choose Us?
            </h2>
            <p className="md:text-[22px] text-[#000000] max-sm:text-justify mb-[16px] poppins-reguler">
              If you’re seeking to optimize your processes, enhance your impact,
              or overcome specific obstacles, we provide the resources and
              support to turn your challenges into opportunities. Let’s solve it
              together If you’re seeking to optimize your processes, enhance
              your impact, or overcome specific obstacles, we provide the
              resources and support to turn your challenges into opportunities.
              Let’s solve it together..
            </p>

            <Link href="/contact">
              <button className=" cursor-pointer text-white px-10 py-4 text-[20px] rounded-[5px] bg-amber-500 duration-500 transition hover:bg-pink-700">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
