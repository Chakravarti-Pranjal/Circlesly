"use client";

import { useRef, useState } from "react";
import ChangePasswordModal from "../modal/change-password-modal";

export default function Profile() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "David ",
    lastName: "Jhon",
    email: "",
    phoneNumber: "",
  });
  const [profilePic, setProfilePic] = useState(null);
  const profilePicRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

   const handleProfileImg = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfilePic(imageUrl);
    }
  };

  const removeProfileImg = () => {
    setProfilePic(null);
    if (profilePicRef.current) {
      profilePicRef.current.value = "";
    }
  };

  const handleSubmit = () => {
    console.log(formData);
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 max-md:p-4 bg-gray-100">
      <h2 className="text-4xl font-bold  text-indigo-900 mb-4">My Profile</h2>

      <div className="flex flex-col md:flex-row w-full justify-center gap-12">
         <div className="flex flex-col items-center mt-12 ">
          <div className="cursor-pointer w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center text-6xl font-semibold text-indigo-900"
          onClick={()=> !profilePic && profilePicRef.current.click()}
          >
          {profilePic ? (
            <div className="relative w-full h-full flex items-center justify-center">
                <img
                  src={profilePic}
                  alt="Profile Pic Preview"
                  className="w-full h-full object-fit rounded-full"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeProfileImg();
                  }}
                  className="absolute top-1 cursor-pointer right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs"
                >
                  x
                </button>
              </div>
            ) : (
              <div
                  className="w-full h-full flex items-center justify-center bg-gray-300 text-indigo-900 text-7xl font-semibold rounded-full cursor-pointer"
                >
                  {formData.firstName.charAt(0).toUpperCase() || " "}
                  <input 
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleProfileImg}
                    ref={profilePicRef}  
                  />
              </div>
            )
          }
            
          </div>
          <p className="mt-2 text-2xl font-semibold">{formData.firstName + formData.lastName}</p>
        </div>
        
      <div className="bg-white md:p-8 max-md:p-4 rounded-lg shadow-lg mt-6 w-full md:max-w-2xl">
        <h3 className="text-2xl font-semibold text-black/80">Personal Information</h3>

        <div className="mt-8 space-y-4">
          <div>
            <label className="block font-medium mb-2">First Name</label>
            <input
              type="text"
              placeholder="Your First Name"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full p-3 border border-[#ccc] outline-none rounded-md"
            />
          </div>
          <div>
            <label className="block font-medium mb-2">Last Name</label>
            <input
              type="text"
              placeholder="Your Last Name"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full p-3 border border-[#ccc] outline-none rounded-md"
            />
          </div>
          <div>
            <label className="block font-medium mb-2">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full p-3 border border-[#ccc] outline-none rounded-md"
            />
          </div>
          <div>
            <label className="block font-medium mb-2">Phone Number</label>
            <input
              type="text"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Your Phone Number"
              className="w-full p-3 border border-[#ccc] outline-none rounded-md"
            />
          </div>
        </div>
        <div className="mt-6 space-y-4">
          <button
            onClick={() => setOpen(true)}
            className="w-72 cursor-pointer bg-indigo-900 text-white p-3 rounded"
          >
            Change Password
          </button>
          <button
            onClick={handleSubmit}
            className="w-full border p-3 cursor-pointer rounded"
          >
            Save Changes
          </button>
        </div>
      </div>

      </div>
      {open && <ChangePasswordModal onClose={() => setOpen(false)} />}
    </div>
  );
}
