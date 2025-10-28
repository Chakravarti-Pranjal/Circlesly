"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
export default function ForgotPassword() {
  const router = useRouter();
  const [value, setValue] = useState({
    email: "",
  });

  const handleChange = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
  };

  //api call
  const HandleSubmit = (e) => {
    e.preventDefault();
    console.log(value);
  };

  return (
    <section className="w-full  bg-gradient-to-t from-white to-pink-100  max-xl:flex max-xl:justify-center grid grid-cols-1 md:grid-cols-2  xl:gap-x-20">
      {/* Left Side: Form Section */}
      <article className="flex justify-center  xl:items-center   w-full py-5 md:py-10">
        <form className="w-[90%] max-w-[515px]" onSubmit={HandleSubmit}>
          {/* Email */}
          <div className="mb-[10px]">
            <h1 className="text-[#022360] mb-[7px] max-xl:text-[30px] xl:text-[40px] poppins-semibold">
              Forgot Password
            </h1>
            <label
              htmlFor="email"
              className="text-[16px] poppins-reguler block text-[#2F3D4C] mb-[26px]"
            >
              Entre your Email or Phone number
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={value.email}
              onChange={handleChange}
              required
              placeholder="robert.langster@gmail.com"
              className="w-full h-[71px] border border-[#ccc] rounded-[5px] px-5 text-[19px] placeholder:font-inter   placeholder:text-[#355B3E] outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            onClick={() => router.push("/forgot-otp")}
            className="w-[100%] h-[58px]  bg-[#022360] rounded-[5px] text-white text-[22px] font-medium cursor-pointer"
          >
            Send Otp
          </button>
        </form>
      </article>

      {/* Right Side: Placeholder Section */}
      <aside
        className="hidden xl:flex justify-center items-center bg-cover bg-center w-[550px]  h-[590px]"
        style={{ backgroundImage: "url(/images/sendOtpBg.svg)" }}
      ></aside>
    </section>
  );
}
