import ContactInformation from "../ui/home/contacts-Information";
import OurSubscriptionPlans from "../ui/home/our-subscription-plans";
import StudentsSlider from "../ui/home/our-students-slider";
import BlogSlider from "../ui/home/latest-blogs-slider";
import Subscribe from "../ui/home/subscribe";
import HeaderSection from "../ui/home/header";

export default function Home() {
  return (
    <div>
      <HeaderSection />
      <StudentsSlider />
      <div className=" bg-gradient-to-t from-white to-purple-100">
        <OurSubscriptionPlans />
        <ContactInformation showGradient />
      </div>
      <h2 className="text-[35px] md:text-[45px] Montserrat font-extrabold text-center text-[#022360] ">
        Explore our latest blogs
      </h2>

      <BlogSlider />
      <Subscribe />
    </div>
  );
}
