"use client";
import Image from "next/image";
import NoJobs from "../ui/career/no-jobs";
import { useRouter } from "next/navigation";
export default function Career() {
  const router = useRouter();
  const posts = [
    {
      id: 1,
      companyLogo: "/images/RecentPosts.png",
      icon: "/images/gps.png",
      category: "Tech Design",
      title: "UI UX Designer a tech Design",
      location: "Arizona, USA",
      postedTime: "Posted 11 hours ago",
    },
    {
      id: 2,
      companyLogo: "/images/RecentPosts.png",
      icon: "/images/gps.png",
      category: "Tech Design",
      title: "UI UX Designer a tech Design",
      location: "Arizona, USA",
      postedTime: "Posted 11 hours ago",
    },
    {
      id: 3,
      companyLogo: "/images/RecentPosts.png",
      icon: "/images/gps.png",
      category: "Tech Design",
      title: "UI UX Designer a tech Design",
      location: "Arizona, USA",
      postedTime: "Posted 11 hours ago",
    },
    {
      id: 4,
      companyLogo: "/images/RecentPosts.png",
      icon: "/images/gps.png",
      category: "Tech Design",
      title: "UI UX Designer a tech Design",
      location: "Arizona, USA",
      postedTime: "Posted 11 hours ago",
    },
  ];

  return (
    <section className="px-4 md:px-8 lg:px-16 ">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-[28px] md:text-[38px] font-bold Montserrat mb-[7px]">
          Recent Posts
        </h2>
        <p className="text-[16px] md:text-[20px] poppins-regular text-[#00000099] opacity-60 mb-6">
          {posts.length > 0 ? `${posts.length} new posts today` : ""}
        </p>

        {/* Show NoJobs component when posts list is empty */}
        {posts.length === 0 ? (
          <NoJobs />
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className="flex flex-col md:flex-row items-center bg-white shadow-md p-4 rounded-lg border border-gray-200 gap-4 md:gap-6"
              >
                {/* Company Logo */}
                <div className="w-24 h-24 md:w-36 md:h-36 flex-shrink-0">
                  <Image
                    src={post.companyLogo}
                    alt="Company Logo"
                    width={150}
                    height={145}
                    className="rounded-md"
                  />
                </div>

                {/* Job Info */}
                <div className="flex-1 text-center md:text-left">
                  <p className="text-[#022360] text-[16px] md:text-[18px] poppins-regular">
                    {post.category}
                  </p>
                  <h3 className="text-[18px] md:text-[24px] lg:text-[28px] poppins-medium text-[#000000]">
                    {post.title}
                  </h3>
                  <div className="flex items-center justify-center md:justify-start text-gray-500 space-x-2">
                    <Image
                      src={post.icon}
                      width={16}
                      height={16}
                      alt="location"
                    />
                    <p className="text-[#0000004D] poppins-regular text-[14px]">
                      {post.location}
                    </p>
                  </div>
                  <p className="text-[#000000B2] opacity-70 poppins-regular text-[14px] mt-1">
                    {post.postedTime}
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex space-x-2 md:space-x-3">
                  <button
                    onClick={(e) => {
                      router.push("/career/view-jobs/");
                    }}
                    className="px-4 py-2 text-sm md:text-base poppins-regular cursor-pointer border rounded-lg text-gray-600 hover:bg-gray-100"
                  >
                    View job
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
