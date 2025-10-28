import Image from 'next/image'
import React from 'react'
import { IoIosShareAlt } from "react-icons/io";
import { FaEye } from "react-icons/fa";
import { FaInstagram, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import BlogSlider from '../ui/home/latest-blogs-slider';
import BlogComments from '../ui/blogs/blog-comments';

const blogData = [
  {
    title: "Top Trends in Commercial Real Estate Investing for 2024",
    header: {
      heading: "Top Trends in Commercial Real Estate Investing for 2024",
      highlight: "Commercial Real Estate",
      shares: 12,
      views: 1964,
      mainImage: "/images/blog.png"
    },
    sections: [
      {
        title: "Introduction",
        paragraphs: [
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen bookLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book",
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen bookLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book"
        ]
      },
      {
        title: "The Impact of Seasonality on Real Estate",
        paragraphs: [
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen bookLorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book"
        ]
      },
      {
        image: "/images/blog2.png"
      },
      {
        title: "Top 5 Home Staging Tips to Increase Your Sale Price",
        list: [
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has",
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has",
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has",
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has",
          "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has",
        ]
      }
    ],
    footer: {
      shares: 12,
      socialIcons: ["XTwitter", "Whatsapp", "Instagram"]
    }
  }
];


const BlogDetails = () => {
     const renderSocialIcon = (platform) => {
    switch (platform) {
      case "XTwitter":
        return <FaXTwitter />;
      case "Whatsapp":
        return <FaWhatsapp />;
      case "Instagram":
        return <FaInstagram />;
      default:
        return null;
    }
  };

  return (

     <div className='w-full Montserrat'>
      {blogData.map((blog, i) => (
        <div key={i} className='my-16 md:mx-20 mx-5'>

          <h1 className='text-3xl md:text-5xl font-bold md:leading-16 text-black/80'>
            {blog.header.heading.includes(blog.header.highlight) ? (
                <>
                {blog.header.heading.split(blog.header.highlight)[0]}
                <span className='text-indigo-900'>{blog.header.highlight}</span>
                {blog.header.heading.split(blog.header.highlight)[1]}
                </>
            ) : (
                blog.header.heading
            )}
           </h1>

          <div className='flex gap-4 items-center justify-end mt-4'>
            <div className='flex gap-2 items-center text-sm'>
              <IoIosShareAlt className='size-5' />
              {blog.header.shares}
            </div>
            <div className='flex gap-2 items-center text-sm'>
              <FaEye className='size-4' />
              {blog.header.views}
            </div>
          </div>

          <Image src={blog.header.mainImage} alt='hero' width={1400} height={1200} />

          {blog.sections.map((section, index) => (
            <div key={index} className='my-8 space-y-2 leading-7'>
              {section.title && (
                <h2 className='text-2xl md:text-3xl font-semibold'>{section.title}</h2>
              )}

              {section.paragraphs &&
                section.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}

              {section.image && (
                <Image src={section.image} alt='blog image' width={1400} height={1200} />
              )}

              {section.list &&
                section.list.map((item, idx) => (
                  <div key={idx} className='flex gap-2 items-center'>
                    <p>{idx + 1}.</p>
                    <p>{item}</p>
                  </div>
                ))}
            </div>
          ))}

          <div className='flex gap-5 items-center'>
            <div className='flex gap-2 items-center text-sm'>
              <IoIosShareAlt className='size-5' />
              {blog.footer.shares}
            </div>
            <div className='flex gap-2 items-center'>
              {blog.footer.socialIcons.map((icon, idx) => (
                <div key={idx}>{renderSocialIcon(icon)}</div>
              ))}
            </div>
          </div>

        </div>
      ))}

    {/* component for comments*/}
    <div className='mb-10'>
       <BlogComments />     
    </div>

      <h2 className='text-center text-indigo-900 text-3xl md:text-4xl font-bold'>More Like This</h2>
      <BlogSlider />
    </div>
  )
}

export default BlogDetails
