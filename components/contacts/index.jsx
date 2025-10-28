"use client";
import Image from "next/image";
import Link from "next/link";
import ContactInformation from "../ui/home/contacts-Information";

export default function ContactSection() {
  const socialMedia = [
    {
      name: "Facebook",
      link: "https://www.facebook.com/",
      icon: "/images/facebook.svg",
    },
    {
      name: "Instagram",
      link: "https://www.instagram.com/",
      icon: "/images/instagram.svg",
    },
    {
      name: "LinkedIn",
      link: "https://linkedin.com/",
      icon: "/images/linkedin.svg",
    },
    {
      name: "WhatsApp",
      link: "https://www.whatsapp.com/",
      icon: "/images/whatsapp.svg",
    },
    {
      name: "Twitter",
      link: "https://www.twitter.com/",
      icon: "/images/twitter.svg",
    },
  ];

  return (
    <>
      {/* Contact Header Section */}
      <section className="relative bg-[#022360] text-white md:px-16 ">
        <div className="relative grid grid-cols-1 md:grid-cols-1 xl:grid-cols-2 py-10 max-w-7xl mx-auto  items-center gap-10">
          {/* Left Content */}
          <div className="text-center  md:mt-30 xl:text-left">
            <h1 className="text-[35px] md:text-[46px] Montserrat font-bold">
              Contact Us
            </h1>
            <p className="mt-2 text-[19px] poppins-regular leading-[31px] xl:pr-[240px]">
              Fill the form below to contact with us Fill the form below to
              contact with us
            </p>
          </div>

          {/* Right Image */}
          <div className="flex  justify-center absolute bottom-0 right-30 ">
            <Image
              src="/images/bgContact.png"
              width={430}
              height={340}
              alt="Contact Us"
              className="mx-auto md:ml-auto hidden xl:flex"
            />
          </div>
        </div>

        
      </section>

     <div className="relative flex flex-col md:flex-row items-center lg:px-20">
       {/* Contact Form Positioned on White Card */}
        <div className=" order-2">
          <div>
            <ContactInformation />
          </div>
        </div>
        
      {/* Contact Information & Social Links */}
      <div className="w-full md:w-1/2  md:grid-cols-1 md:mb-[100px] items-center   md:p-10 order-1">
        {/* Left Side: Contact Information */}
        <div className="text-center md:text-left  mt-20 flex max-xl:justify-center ">
          <div>
            <div className="leading-[45px] mb-[32px]">
              <p className="text-[16px] text-[#022360] poppins-light  ">
                Contact with Author
              </p>
              <h2 className="text-[28px] md:text-[38px] Montserrat font-extrabold text-[black] mt-2">
                HAVE QUESTIONS? <br className="hidden md:block" />
                <span className="text-[#022360] ">READY TO HELP!</span>
              </h2>
            </div>

            {/* Send Message Link */}
            <div>
              <Link
                href="#"
                className="text-[#080059] poppins-reguler text-[20px] flex items-center gap-2 justify-center md:justify-start hover:underline"
              >
                Send us a message →
              </Link>
            </div>
            {/* Social Media Links */}
            <div className="mt-5">
              <p className="text-[22px]  Montserrat mb-5 font-bold text-[black]">
                Follow us on Social Media
              </p>
              <div className="flex gap-4 flex-wrap justify-center md:justify-start">
                {socialMedia.map((item, index) => (
                  <Link
                    key={index}
                    href={item.link}
                    className="group p-3  rounded-full bg-pink-500 text-[#080059] hover:bg-[#080059] transition flex items-center justify-center w-12 h-12"
                    aria-label={item.name}
                  >
                    <Image
                      src={item.icon}
                      alt={item.name}
                      width={20}
                      height={20}
                      className="w-5 h-5 group-hover:filter-none"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
     </div>
    </>
  );
}
