export default function Analytics() {
  return (
    <div>
      <div>
        <h1 className="xl:text-[32px] max-xl:text-center text-[25px] text-[#022360] font-inter font-semibold">
          Welcome Neeraj!
        </h1>

        {/* Stats Section */}
        <div className="flex gap-4 max-xl:flex-col mt-5">
          {[
            {
              label: "Total Submit Questions",
              value: 0,
              color: "text-[#8130F2ED]",
            },
            {
              label: "Total Solved Questions",
              value: 0,
              color: "text-[#5096F2]",
            },
            {
              label: "Total Unsolved Questions",
              value: 0,
              color: "text-[#D97823]",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="flex-1 bg-white shadow-md p-6 text-center rounded-lg border border-gray-300"
            >
              <p className="text-[#475467] text-[18px] font-inter font-medium">
                {stat.label}
              </p>
              <p
                className={`text-[40px] font-inter font-semibold ${stat.color}`}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Latest Submit Questions */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="max-xl:text-[18px] max-md:text-center xl:text-left xl:text-[22px] text-[#022360] font-inter mb-5 font-medium">
            Latest Submit Questions
          </h2>
          {Array(2)
            .fill({
              question: "What is DSA? Explain briefly",
              date: "23-04-2024",
            })
            .map((item, index) => (
              <div
                key={index}
                className="border border-gray-300 px-5 mb-5 shadow-md rounded-lg py-4"
              >
                <div className="flex justify-between max-md:flex-col items-center">
                  <p className="font-semibold max-md:text-[15px] max-md:mb-2 xl:text-[20px] font-inter text-[#022360]">
                    {index + 1}. {item.question}
                  </p>
                  <p className=" text-gray-500 text-[16px] font-inter">
                    Submit Date: {item.date}
                  </p>
                </div>

                <p className="text-[#000000B8] max-md:text-center opacity-90 max-md:text-[15px] xl:text-[18px] poppins-light">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry...
                </p>
              </div>
            ))}
          <div className="text-center mt-4">
            <button className="px-7 py-3  rounded-lg hover:bg-[#022360] hover:text-white border poppins-medium cursor-pointer border-[#022360]  text-[#022360]">
              View More
            </button>
          </div>
        </div>

        {/* Solved Questions Section */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="max-xl:text-[18px] max-md:text-center xl:text-left xl:text-[22px] text-[#022360] font-inter mb-5 font-medium">
            Solved questions
          </h2>
          {Array(2)
            .fill({
              question: "What is DSA? Explain briefly",
              date: "23-04-2024",
            })
            .map((item, index) => (
              <div
                key={index}
                className="border border-gray-300 px-5 mb-5 shadow-md rounded-lg py-4"
              >
                <div className="flex justify-between max-md:flex-col items-center">
                  <p className="font-semibold max-md:text-[15px] max-md:mb-2 xl:text-[20px] font-inter text-[#022360]">
                    {index + 1}. {item.question}
                  </p>
                  <p className=" text-gray-500 text-[16px] font-inter">
                    Submit Date: {item.date}
                  </p>
                </div>

                <p className="text-[#000000B8] max-md:text-center opacity-90 max-md:text-[15px] xl:text-[18px] poppins-light">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry...
                </p>
              </div>
            ))}
          <div className="text-center mt-4">
            <button className="px-7 py-3  rounded-lg hover:bg-[#022360] hover:text-white border poppins-medium cursor-pointer border-[#022360]  text-[#022360]">
              View More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
