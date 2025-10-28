"use client"
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react'
import Marquee from 'react-fast-marquee';
import { FaArrowRightLong } from "react-icons/fa6";

const HeaderSection = () => {
  const [slideText, setSlideText] = useState(['UI/UX Designer', "Frontend Developer", "Backend Developer", "DevOps", "Quality Assurance"])
  const [imgs, setImgs] = useState(['/images/hero1.png','/images/hero2.png','/images/hero3.png']);
  const [headLine, setHeadLine] = useState(
  <>
    Stuck On A <br /> Problem? Get Experts <br /> Help <span className='text-[#022360]'>Instantly!</span>
  </>
);

  const [subHeadLine, setSubHeadLine] = useState('If you’re seeking to optimize your processes, enhance your impact, or overcome specific obstacles, we provide the resources and support to turn your challenges into opportunities. Let’s solve it together.')
  

  return (
    <div className='w-full'>
      <div className='mx-auto flex items-center px-8 md:px-6  lg:w-11/12 xl:w-10/12 relative '>
        <div className="w-full lg:w-1/2 Montserrat py-14  ">
            <h1 className='text-3xl md:text-5xl font-extrabold  md:leading-14'>{headLine}</h1>
            <p className="my-6 text-gray-400 font-semibold text-lg">
                {subHeadLine}
            </p>

            <Link href='/services'>
              <button className='px-6 py-4 text-white bg-[#022360] flex items-center gap-3 text-xl rounded-lg cursor-pointer'>
                Get Started
                <FaArrowRightLong/>
              </button>
            </Link>
        </div>
        <div className=" absolute top-0 -right-2 hidden lg:block">
          <div>
            <Image src="/images/hero.png" alt='heroImage' width={520} height={520} />
            {/*img1 container */}
            <div className='bg-white  h-44  w-[10.8rem] absolute bottom-[12.7rem] right-[18.5rem] rotate-[-8.9deg] '>
              <Image src={imgs[0]} alt='hero1' width={176} height={173} />
            </div>
            {/*img2 container */}
            <div className='bg-white  h-44  w-[10.8rem] absolute bottom-[15.1rem] right-[6.2rem] rotate-[10deg] '>
              <Image src={imgs[1]} alt='hero1' width={176} height={173} />
            </div>
            {/*img3 container */}
            <div className='bg-white  h-44  w-[10.8rem] absolute bottom-2 right-46.5 '>
              <Image src={imgs[2]} alt='hero1' width={176} height={173} />
            </div>
            
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center  py-8 bg-[#022360] md:gap-3.5 w-full">
      <Marquee className='w-full ' speed={120}>
         {slideText.map((slide, index)=>(
            <div key={index} className='text-white font-bold text-2xl flex items-center justify-center gap-2 ml-10'>
              <span>{slide}</span>
              <Image src='/images/star.png' alt='star' width={50} height={50} />
            </div>
         ))}
      </Marquee>          
      
        
      </div>
    </div>
  )
}

export default HeaderSection
