import OurServices from "../ui/services/our-services";
import OurSubscriptionPlans from "../ui/home/our-subscription-plans";
import StudentsSlider from "../ui/home/our-students-slider";
import ContactInformation from "../ui/home/contacts-Information";
export default function Services() {
  return (
    <div className="">
      <div className="w-full h-[457px] bg-gray-200  flex justify-center items-center">
        <div className="text-center">
          <h1 className="md:text-[54px] max-md:text-[40px] Montserrat font-extrabold text-[#022360]">
            Our Services
          </h1>
          <p className="md:text-[22px] max-md:text-[12px] poppins-regular text-[#000000CC]">
            If you’re seeking to optimize your processes, enhance your impact,
            or overcome specific
            <br /> obstacles, we provide the resources and support to turn your
            challenges into opportunities. Let’s <br /> solve it together.
          </p>
        </div>
      </div>
      <OurServices />
      <OurSubscriptionPlans />
      <StudentsSlider />
      <ContactInformation />
    </div>
  );
}
