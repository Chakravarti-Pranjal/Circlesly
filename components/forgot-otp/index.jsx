"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
export default function ForgotPasswordOtp() {
  const router = useRouter();
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const handleChange = (e, index) => {
    if (isNaN(e.target.value)) return;
    const newOtp = [...otp];
    newOtp[index] = e.target.value;
    setOtp(newOtp);

    if (e.target.value && index < otp.length - 1) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-input-${index - 1}`).focus();
    }
  };

  //api call
  const handleSubmit = async (e) => {
    e.preventDefault();
    const joinOtp = otp.join("");
    try {
      const { data } = await axios.post("/api/verify-otp", { otp: joinOtp });
      console.log(data);
      alert("Otp verified successfully");
      router.push("/create-password");
    } catch (error) {
      alert("Failed to verify otp. Please try again.");
      return;
    }
  };

  return (
    <section className="w-full bg-gradient-to-t from-white to-pink-100  max-xl:flex max-xl:justify-center grid grid-cols-1 md:grid-cols-2  xl:gap-x-20 ">
      {/* Left Side: Form Section */}
      <article className="flex justify-center items-center   w-full py-5">
        <form className="w-[90%] max-w-[515px]" onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-[10px] text-center">
            <h1 className="text-[#022360] mb-[7px] max-xl:text-[30px] xl:text-[40px] poppins-semibold">
              Entre 6 digit OTP
            </h1>
            <label
              htmlFor="email"
              className="text-[16px] poppins-reguler block text-[#2F3D4C] mb-[25px]"
            >
              Entre 6 digit otp that have been sent to your number
            </label>

            <div className="flex justify-between md:gap-x-[17px] max-md:gap-x-[5px] mb-[25px]">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-input-${index}`}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="md:w-[59px] md:h-[80px] max-md:w-[50px] max-md:h-[50px]  text-[32px] poppins-reguler text-center border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  required
                />
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            onClick={() => router.push("/create-password")}
            className="w-[100%] h-[58px]  bg-[#022360] rounded-[5px] text-white text-[22px] font-medium cursor-pointer"
          >
            Verify
          </button>
        </form>
      </article>

      {/* Right Side: Placeholder Section */}
      <aside
        className="hidden xl:flex justify-center items-center bg-cover bg-center w-[550px]   h-[590px]"
        style={{ backgroundImage: "url(/images/sendOtpBg.svg)" }}
      ></aside>
    </section>
  );
}
