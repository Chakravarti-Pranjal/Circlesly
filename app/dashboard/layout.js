"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function DashboardLayout({ children }) {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [value, setValue] = useState({ search: "" });
  const [isSearchOpen, setIsSearchOpen] = useState("Analytics");

  const handleSearch = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
  };

  const menu = [
    { 
      name: "Analytics", 
      icon: "/images/analytics.png", 
      icon2: '/icons/active-Analytic.png',
      path: "/dashboard" },
    {
      name: "Question Submit",
      icon: '/icons/submit.png',
      icon2: "/images/createpost.png",
      path: "/dashboard/submit-questions",
    },
    {
      name: "Question Received",
      icon: "/images/setting.png",
      icon2: '/icons/all.png',
      path: "/dashboard/questions-received",
    },
    {
      name: "Solved Questions",
      icon: "/images/postpage.png",
      icon2: '/icons/solved.png',
      path: "/dashboard/solved-questions",
    },
    {
      name: "Unsolved Questions",
      icon: "/icons/unsolved1.png",
      icon2: '/icons/unsolved2.png',
      path: "/dashboard/unsolved-questions",
    },
    {
      name: "Instructor Details",
       icon: "/icons/ques-detail.png",
      icon2: "/icons/ques-details.png",
      path: "/dashboard/instructor-details",
    },
    {
      name: "Student Reports",
      icon: "/images/allservices.png",
      icon2: "/images/allservices.png",
      path: "/dashboard/students-reports",
    },
  ];

  return (
    <div className="flex bg-gray-100">
      {/* Sidebar */}
      <div
        className={`relative hidden xl:block bg-white shadow-lg border-r border-gray-200 py-6 transition-all duration-500 ${
          isOpen ? "w-[300px]" : "w-16"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-center px-4 pb-5">
          {isOpen && (
            <Image
              src="/images/footerLogo.svg"
              alt="Logo"
              width={70}
              height={70}
            />
          )}
        </div>

        {/* Sidebar Menu */}
        <nav className="mt-4">
          {menu.map((item, index) => (
            <Link
              href={item.path}
              key={index}
              onClick={() => setIsSearchOpen(item.name)}
              className={`flex items-center px-4 py-3 font-inter hover:bg-gray-100 cursor-pointer ${
                isOpen ? "gap-3" : "justify-center"
              }`}
            >
              <Image src={isSearchOpen === item.name ? item.icon2 : item.icon} alt={item.name} width={25} height={25} />
              {isOpen && (
                <span
                  className={`text-[#4C4C4C99] font-inter text-[18px] ${
                    isSearchOpen === item.name ? "text-[#022360]" : ""
                  }`}
                >
                  {item.name}
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="absolute -right-3 top-23 bg-[#022360] rounded-full w-[28px] h-[28px] flex justify-center items-center cursor-pointer shadow-md transition"
        >
          <Image
            src={
              isOpen ? "/images/rightIcon.png" : "/images/rightIconSlider.png"
            }
            alt="Toggle Sidebar"
            width={22}
            height={22}
          />
        </button>
      </div>

      {/* Main Section */}
      <div className="flex flex-col w-full">
        {/* Navbar */}
        <div className="flex justify-between items-center bg-white shadow-md px-6 py-4 relative">
          {/* Left Side */}
          <div className="flex items-center gap-4 xl:hidden">
            <Image
              src="/images/footerLogo.svg"
              alt="Logo"
              width={40}
              height={40}
            />
            <div className="relative w-full">
              <input
                type="text"
                name="search"
                placeholder="Search"
                value={value.search}
                onChange={handleSearch}
                className="w-full px-4 py-2 pl-10 bg-gray-100 outline-none h-[40px] rounded-lg text-sm"
              />
              <Image
                src="/images/search.png"
                alt="Search"
                width={18}
                height={18}
                className="absolute left-3 top-1/2 transform -translate-y-1/2"
              />
            </div>
          </div>

          {/* Desktop Search */}
          <div className="hidden xl:flex items-center space-x-8 w-[50%]">
            <div className="flex items-center cursor-pointer space-x-2">
              <Image
                src="/images/dashboard.png"
                alt="Dashboard"
                width={22}
                height={22}
              />
              <span className="font-inter font-semibold text-[#00000066] opacity-90 text-[12px]">
                Dashboard
              </span>
            </div>
            <div className="relative w-1/3">
              <input
                type="text"
                name="search"
                placeholder="Search"
                value={value.search}
                onChange={handleSearch}
                className="w-full px-4 py-2 pl-12 bg-gray-100 outline-none h-[45px] rounded-lg text-sm"
              />
              <Image
                src="/images/search.png"
                alt="Search"
                width={20}
                height={20}
                className="absolute left-3 top-1/2 transform -translate-y-1/2"
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <button className="hidden xl:block bg-[#022360] text-white px-8 py-3 font-inter rounded-lg text-[14px] shadow-md font-semibold cursor-pointer hover:bg-[#011b4d]">
              Log out
            </button>
            <button
              onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
              className="xl:hidden block ml-10 text-[#022360] text-[24px] font-bold"
            >
              {isMobileNavOpen ? "✖" : "☰"}
            </button>
          </div>

          {/* Mobile Navbar Dropdown */}
          {isMobileNavOpen && (
            <div className="absolute top-full left-0 w-full bg-white shadow-md p-4 z-50">
              <nav className="flex flex-col space-y-4">
                {menu.map((item, index) => (
                  <Link
                    href={item.path}
                    key={index}
                    onClick={() => {
                      setIsSearchOpen(item.name);
                      setIsMobileNavOpen(false);
                    }}
                    className={`text-[#4C4C4C99] font-inter text-[18px] hover:text-[#022360] ${
                      isSearchOpen === item.name ? "text-[#022360]" : ""
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <button className="bg-[#022360] text-white w-full py-3 font-inter rounded-lg text-[14px] shadow-md font-semibold cursor-pointer hover:bg-[#011b4d]">
                  Log out
                </button>
              </nav>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
