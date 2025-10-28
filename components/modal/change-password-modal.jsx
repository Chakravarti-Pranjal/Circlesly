"use client";
import React, { useState } from "react";
import Image from "next/image";

export default function ChangePasswordModal({ onClose }) {
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

const [visibility, setVisibility] = useState({
    password: false,
    confirmPassword: false,
  });

  const handleSubmit = () => {
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    console.log(formData);
    onClose();
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleVisibility = (field) => {
    setVisibility((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return (
    <div className="fixed inset-0 flex z-[100000000000000] items-center max-md:p-4 justify-center bg-black/80">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="md:text-3xl max-md:text-lg font-bold text-indigo-900">
            Create New Password
          </h2>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-900 cursor-pointer text-xl"
          >
            ✖
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block font-medium mb-2">New Password</label>
            <div className="border border-[#ccc] flex items-center rounded-md pr-5">
              <input
                type={visibility.password ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter New Password"
                required
                className="w-full p-3   outline-none"
              />
              <button
                type="button"
                onClick={() => toggleVisibility("password")}
                className="cursor-pointer"
              >
                <Image
                  src={visibility.password ? "/images/show.svg" : "/images/hide.svg"}
                  alt={"showPwd"}
                  width={24}
                  height={24}
                />
              </button>
            </div>
          </div>

          <div>
            <label className="block font-medium mb-2">ConfirmPassword</label>

            <div className="border border-[#ccc] flex items-center rounded-md pr-5">
              <input
                type={visibility.confirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                required
                className="w-full p-3   outline-none"
              />
              <button
                type="button"
                onClick={() => toggleVisibility("confirmPassword")}
                className="cursor-pointer"
              >
                <Image
                  src={visibility.confirmPassword ? "/images/show.svg" : "/images/hide.svg"}
                  alt={"showPwd"}
                  width={24}
                  height={24}
                />
              </button>
            </div>
          </div>
          <button
            onClick={handleSubmit}
            className="w-full cursor-pointer bg-indigo-900 text-white py-3 rounded hover:bg-indigo-800 mt-3"
          >
            Create Password
          </button>
        </div>
      </div>
    </div>
  );
}
