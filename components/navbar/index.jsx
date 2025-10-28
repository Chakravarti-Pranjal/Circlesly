"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/about-us" },
  { name: "Contact", href: "/contacts" },
  { name: "Services", href: "/services" },
  { name: "Blogs", href: "/blogs" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className={`bg-white shadow-md w-full h-[88px] sticky top-0 z-[999] flex items-center justify-between px-6 md:px-12`}>
      {/* Mobile Logo (Visible on small screens) */}
      <div className="md:hidden flex items-center">
        <Link href="/">
          <Image
            src="/images/footerLogo.svg"
            alt="logo"
            width={70}
            height={70}
            className="mb-[10px]"
          />
        </Link>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center space-x-[49px] mx-auto">
        {navItems.map(({ name, href }) => (
          <Link href={href} key={href}>
            <p
              className={`text-[20px] hover:text-[#022360] transition duration-300 ${
                pathname === href
                  ? "text-[#022360] poppins-semibold"
                  : "text-[#0000004D] poppins-regular"
              }`}
            >
              {name}
            </p>
          </Link>
        ))}
      </div>

      {/* Login Button - Desktop */}
      <Link
        href="/login"
        className="hidden md:flex bg-[#022360] text-white px-8 py-3 poppins-semibold rounded-lg text-[18px] hover:bg-[#011A47] transition"
      >
        Login
      </Link>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-[#022360] focus:outline-none"
        onClick={() => setOpen(!open)}
      >
        {open ? (
          <span className="text-3xl">✖</span>
        ) : (
          <span className="text-3xl">☰</span>
        )}
      </button>

      {/* Mobile Menu */}
      {open && (
        <div
          className="absolute top-[88px] left-0 w-full z-[1000000000] shadow-md flex flex-col items-center space-y-6 py-6 md:hidden"
          style={{ backgroundColor: "rgb(30, 30, 30)" }}
        >
          {navItems.map(({ name, href }) => (
            <Link href={href} key={href}>
              <p
                className={`text-[18px] poppins-semibold hover:text-[#022360] text-white transition duration-300 ${
                  pathname === href ? "text-[#022360]" : "text-[#0000004D]"
                }`}
              >
                {name}
              </p>
            </Link>
          ))}

          {/* Login Button - Mobile */}
          <Link
            href="/login"
            className="bg-[#022360] text-white px-8 py-3 poppins-semibold rounded-lg text-[18px] hover:bg-[#011A47] transition"
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
