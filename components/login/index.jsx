"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import axios from "axios";
export default function Login() {
  const router = useRouter();
  const [isChecked, setIsChecked] = useState(false);
  const [value, setValue] = useState({
    email: "",
    password: "",
  });
  const [password, setPassword] = useState(false);

  const handleChange = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
  };

  //api call
  const HandleSubmit = (e) => {
    e.preventDefault();
    // check if user is remembered
    if (!isChecked) {
      alert("Remember");
      return;
    }

    console.log(value);
  };

  //GoogleSignup
  const GoogleSignup = () => {
    alert("GoogleSignup");
  };

  //FacebookSignup
  const LinkedInSignup = () => {
    alert("LinkedInSignup");
  };

  return (
    <section className="w-full bg-gradient-to-l  from-white to-pink-50   max-xl:flex max-xl:justify-center flex flex-col md:flex-row place-items-center border border-[#ccc] ">
      {/* Left Side: Form Section */}
      <div className="flex justify-center py-10  xl:items-center   w-full order-2 md:order-1">
        <form className="w-[90%] max-w-[515px]" onSubmit={HandleSubmit}>
          {/* Email */}
          <div className="mb-[24px]">
            <label
              htmlFor="email"
              className="text-[16px] font-inter font-semibold  block text-[#2F3D4C] mb-[8px]"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={value.email}
              onChange={handleChange}
              placeholder="robert.langster@gmail.com"
              required
              className="w-full py-3 border border-[#ccc]  rounded-[5px] px-5 text-[19px] font-inter  font-normal placeholder:text-[#355B3E] outline-none"
            />
          </div>
          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="text-[16px] font-inter font-semibold block text-[#355B3E] mb-[8px]"
            >
              Password
            </label>

            <div className="border border-[#ccc] flex items-center rounded-[5px] pr-5 mb-[24px]">
              <input
                type={password ? "text" : "password"}
                id="password"
                name="password"
                value={value.password}
                onChange={handleChange}
                placeholder="1235678g"
                required
                className="w-full py-3 rounded-[5px] px-5 text-[19px] placeholder:font-inter  placeholder:text-[#355B3E]  outline-none"
              />
              <button
                type="button"
                onClick={() => setPassword(!password)}
                className="cursor-pointer"
              >
                <Image
                  src={password ? "/images/show.svg" : "/images/hide.svg"}
                  alt={"showPwd"}
                  width={24}
                  height={24}
                />
              </button>
            </div>
          </div>
          {/* Remember me */}
          <div className="flex justify-between items-center mb-[24px]">
            <div className="flex items-center gap-x-[8px]">
              <input
                type="checkbox"
                name="checkbox"
                checked={isChecked}
                onChange={() => setIsChecked(!isChecked)}
                className="w-[16px] h-[16px] cursor-pointer"
              />
              <p className="text-[#355B3E] text-[16px] font-inter font-reguler">
                Remember me
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => router.push("/forgot-password")}
                className="text-[#F20E06] underline text-[16px] font-inter font-reguler cursor-pointer"
              >
                Forgot Password
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-[100%] py-2 mb-[8px] bg-[#022360] rounded-[5px] text-white text-[22px] poppins-medium cursor-pointer"
          >
            Login
          </button>

          {/* Divider */}
          <div className="flex items-center gap-x-2 mb-[10px]">
            <div className="w-full border  border-[#182946]"></div>
            <span className="text-[16px] text-[#182946] poppins-light">or</span>
            <div className="w-full border border-[#182946]"></div>
          </div>

          {/* Google  Buttons */}
          <button
            type="button"
            onClick={GoogleSignup}
            className="w-[100%] py-2 mb-[13px] bg-[#1A83FF] rounded-[5px] text-white max-md:text-[18px] md:text-[22px] cursor-pointer poppins-medium "
          >
            Continue with Google
          </button>

          {/* Facebook  Buttons */}
          <button
            type="button"
            onClick={LinkedInSignup}
            className="w-[100%] py-2 mb-[8px] bg-[#3B5998] rounded-[5px] text-white max-md:text-[18px] md:text-[22px]  cursor-pointer poppins-medium "
          >
            Continue with LinkedIn
          </button>
        </form>
      </div>

      {/* Right Side: Placeholder Section */}
      <div
        className=" xl:flex justify-center items-center bg-cover bg-center w-full  md:min-h-screen py-5 md:py-10 order-1 md:order-2"
        style={{ backgroundImage: "url(/images/loginBg.svg)" }}
      >
        <div className="text-center">
          <p className="text-3xl md:text-[62px] Montserrat font-semibold md:leading-[76px] text-[#FFFFFF]">
            HAVE AN <br className="hidden md:block" />
            ACCOUNT?
          </p>
          <p className="text-white text-sm md:text-[18px] poppins-regular md:leading-7 mt-2 mb-[17px]">
            Lorem ipsum, placeholder or dummy text used in typesetting and
            <br className="hidden md:block" /> graphic design for previewing layouts.
          </p>

          <button
            type="button"
            onClick={() => router.push("/signup")}
            className="w-[239px] h-10 md:h-[72px] poppins-medium hover:bg-blue-700 hover:text-white duration-500 transition  bg-[#FFFFFF] rounded-[5px] text-[#022360] md:text-[26px] font-medium cursor-pointer"
          >
            Sign Up
          </button>
        </div>
      </div>
    </section>
  );
}
