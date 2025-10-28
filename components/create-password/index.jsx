"use client";
import { useState } from "react";
import Image from "next/image";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function CreateNewPassword() {
  const router = useRouter();
  //value
  const [value, setValue] = useState({
    password: "",
    confirmPassword: "",
  });
  //password show hide
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    setValue({
      ...value,
      [e.target.name]: e.target.value,
    });
  };

  //submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (value.password !== value.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    try {
      await axios.post("/api/create-password", value);
      alert("Password created successfully. You can now login.");
    } catch (error) {
      alert("Failed to create password. Please try again.");
      return;
    }

    console.log("Password:", value.password);
    console.log("Confirm Password:", value.confirmPassword);
  };

  return (
    <div className="flex justify-center bg-gradient-to-t from-yellow-100 via-white to-pink-100   xl:items-center md:py-24">
      <div className="w-[90%] max-w-[515px]  max-xl:py-20">
        <h2 className="text-[40px] max-sm:text-[30px] poppins-semibold text-[#022360] mb-[10px]">
          Create New Password
        </h2>
        {/* input fileds */}
        <form className="w-full" onSubmit={handleSubmit}>
          <div>
            <div className="border border-[#022360] flex items-center rounded-[5px] pr-5 mb-[21px]">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={value.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="w-full h-[71px] rounded-[5px] px-5 text-[19px] placeholder:font-inter placeholder:text-[#355B3E] outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer"
              >
                <Image
                  src={showPassword ? "/images/show.svg" : "/images/hide.svg"}
                  alt="showPwd"
                  width={24}
                  height={24}
                />
              </button>
            </div>

            <div className="border border-[#022360] flex items-center rounded-[5px] pr-5 mb-[21px]">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={value.confirmPassword}
                onChange={handleChange}
                placeholder="Enter new password again"
                required
                className="w-full h-[71px] rounded-[5px] px-5 text-[19px]  placeholder:font-inter placeholder:text-[#355B3E] outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="cursor-pointer"
              >
                <Image
                  src={
                    showConfirmPassword
                      ? "/images/show.svg"
                      : "/images/hide.svg"
                  }
                  alt="showPwd"
                  width={24}
                  height={24}
                />
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            onClick={() => router.push("/login")}
            className="w-full h-[71px] bg-[#022360] rounded-[5px] text-white text-[22px] font-medium cursor-pointer"
          >
            Create Password
          </button>
        </form>
      </div>
    </div>
  );
}
