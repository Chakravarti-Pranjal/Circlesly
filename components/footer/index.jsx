import Link from "next/link";
import Image from "next/image";
export default function Footer() {
  const Icons = [
    {
      path: "/images/facebook.svg",
      link: "https://www.facebook.com/",
    },
    {
      path: "/images/instagram.svg",
      link: "https://www.instagram.com/",
    },
    {
      path: "/images/linkedin.svg",
      link: "https://twitter.com/",
    },
    {
      path: "/images/whatsapp.svg",
      link: "https://www.linkedin.com/",
    },
    {
      path: "/images/twitter.svg",
      link: "https://www.whatsapp.com/",
    },
  ];

  const Menu = [
    { name: "Home", href: "/" },
    { name: "About us", href: "/about-us" },
    { name: "Contact", href: "/contact" },
    { name: "Services", href: "/services" },
    { name: "Blogs", href: "/blogs" },
    { name: "Career", href: "/career" },
  ];

  return (
    <>
      <footer className="bg-[#0D0055] text-white py-[50px] px-6">
        <div className=" max-md:w-[100%] md:w-[80%] mx-auto grid max-sm:grid-cols-1 xl:grid-cols-4 lg:grid-cols-2 max-lg:mb-5 max-lg:grid-cols-2 md:gap-5">
          {/* Logo and About Section */}
          <div className="max-md:mb-5   ">
            <Link href="/">
              <Image
                src="/images/footerLogo.svg"
                alt="logo"
                width={70}
                height={70}
                className="mb-[10px]"
              />
            </Link>
            <p className=" text-[16px] text-white  Roboto  font-normal leading-[24px]">
              Lorem Ipsum, sometimes referred <br /> to as 'lipsum', is the
              placeholder <br />
              text used in design when creating <br /> content.
            </p>
          </div>

          {/* Quick Links */}
          <div className="max-md:mb-5 lg:ml-20">
            <h3 className="text-[16px] font-bold Montserrat  mb-[26px]">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {Menu.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white Roboto hover:underline text-[16px] font-medium leading-[24px]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="max-md:mb-5 ">
            <h3 className="text-[16px] font-bold Montserrat mb-[26px]">
              Contact
            </h3>
            <p className="font-sans font-reguler text-white text-[16px]">
              2951 E Overland Rd #140,
              <br />
              Meridian, ID 83642,
              <br />
              United States
            </p>
          </div>

          {/* Social Media Links */}
          <div>
            <h3 className="text-[16px] font-bold Montserrat mb-[26px]">
              Follow us on Social Media
            </h3>
            <div className="flex space-x-[10px]">
              {Icons.map((platform) => (
                <Link href={platform.link} key={platform.link}>
                  <div className="w-[36px] h-[36px] hover:bg-pink-600 transition duration-300 hover:text-white flex items-center justify-center border border-white rounded-full ">
                    <Image
                      src={platform.path}
                      alt="Social Icon"
                      width={12}
                      height={12}
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>
      <div className="py-2 border-t bg-[#0D0055] border-white text-center text-[#FFFFFF]">
        <Link
          href="https://designbazaar.in"
          target="_blank"
          className=" text-[12px] md:text-[16px] poppins-semibold text-[#FFFFFF]"
        >
          Design Bazaar 
        </Link>
        © 2025 - All Rights Reserved.
      </div>
    </>
  );
}
