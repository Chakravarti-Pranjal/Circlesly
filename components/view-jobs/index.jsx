"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

const jobData = {
  title: "Senior UI UX Designer",
  position: "UI/UX Designer",
  applyLink: "/career/view-jobs/apply",
  companyInfo: [
    {
      icon: "/icons/emp.png",
      label: "1 to 5 members"
    },
    {
      icon: "/icons/female.png",
      label: "Female Employee"
    }
  ],
  jobDetails: {
    location: "Delhi",
    workType: "On-site Required",
    salary: "10k-15k",
    languages: "Hindi, English",
    experience: "2 years to 4 years"
  },
  aboutJob: [
    `Lorem Ipsum is simply dummy text of the printing and typesetting
    industry. Lorem Ipsum has been the industry's standard dummy
    text ever since the 1500s, when an unknown printer took a galley
    of type and scrambled it to make a type specimen bookLorem
    Ipsum is simply dummy text of the printing and typesetting ind
    Lorem Ipsum is simply dummy text of the printing and`,
    `Lorem Ipsum is simply dummy text of the printing and typesetting
    industry. Lorem Ipsum has been the industry's standard dummy
    text ever since the 1500s, when an unknown printer took a galley
    of type and scrambled it to make a type specimen bookLorem
    Ipsum is simply dummy text of the printing and typesetting ind
    Lorem Ipsum is simply dummy text of the printing and`
  ]
};

export default function JobDetails() {
  const router = useRouter();



  return (
    <section className="px-4 md:px-10 lg:px-16  Montserrat">
      <div className="max-w-7xl mx-auto bg-white shadow-md rounded-3xl border border-gray-200 p-6 md:p-10">
        <div className="flex flex-col xl:flex-row gap-6">
          <div className="flex-1">
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#00000099] opacity-90 text-[16px] poppins-reguler">
                    {jobData.position}
                  </p>
                  <h1 className="text-[20px] md:text-3xl font-extrabold mb-4">
                    {jobData.title}
                  </h1>
                </div>
                <button
                  onClick={() => router.push(jobData.applyLink)}
                  className="bg-[#022360] poppins-medium cursor-pointer text-white py-2 px-4 md:px-8 md:py-3 hover:bg-[#022360e3] transition rounded-full"
                >
                  Apply now
                </button>
              </div>

              <div className="flex items-center gap-6 mb-5">
                {jobData.companyInfo.map((info, index) => (
                  <span key={index} className="flex items-center gap-2">
                    <Image
                      src={info.icon}
                      width={30}
                      height={30}
                      alt={info.label}
                    />
                    <p>{info.label}</p>
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <h2 className="text-xl font-semibold mb-3">Job Details</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-2">
                  <div>
                    <p className="text-[#0000004D]">Job Location</p>
                    <p>{jobData.jobDetails.location}</p>
                  </div>
                  <div>
                    <p className="text-[#0000004D]">On-site</p>
                    <p>{jobData.jobDetails.workType}</p>
                  </div>
                  <div>
                    <p className="text-[#0000004D]">Salary Range</p>
                    <p>{jobData.jobDetails.salary}</p>
                  </div>
                  <div>
                    <p className="text-[#0000004D]">Language Required</p>
                    <p>{jobData.jobDetails.languages}</p>
                  </div>
                  <div>
                    <p className="text-[#0000004D]">Experience Required</p>
                    <p>{jobData.jobDetails.experience}</p>
                  </div>
                </div>
              </div>

              <hr className="text-[#0000004D] my-6" />
            </div>

            <div className="mb-6">
              <h2 className="text-[20px] Montserrat font-semibold mb-2">
                About Job
              </h2>
              {jobData.aboutJob.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[16px] text-[#000000B8] opacity-80 leading-[26px] poppins-light mb-3"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



{/* Right Sidebar - Job Info */}
         {/* <div className="w-full xl:w-[35%]  bg-white shadow-md rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-4 mb-4">
              <Image
                src="/images/RecentPosts.png"
                width={50}
                height={50}
                alt="Company Logo"
                className="rounded-full"
              />
              <div>
                <h3 className="text-lg font-semibold">Jhon Smith</h3>
                <p className="text-gray-500 text-sm">HR Consultant</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4">
              {[
                { label: "Job Type", value: "UI/UX Designer" },
                { label: "Job Location", value: "Arizona, USA" },
                { label: "On-site", value: "On-site Required" },
                { label: "Job Posted", value: "30 January 2024" },
              ].map((item, index) => (
                <div key={index} className="mb-5">
                  <p className="text-[16px] mb-3 text-[#0000004D] opacity-80 poppins-medium">
                    {item.label}
                  </p>
                  <p className="text-[18px] text-[#000000] poppins-medium">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Apply Button 
            <button
              onClick={() => {
                router.push("/career/view-jobs/apply");
              }}
              className="w-full cursor-pointer poppins-medium bg-indigo-700 text-white mt-4 px-6 py-3 rounded-lg hover:bg-indigo-800 transition"
            >
              Apply now
            </button>
          </div>*/}