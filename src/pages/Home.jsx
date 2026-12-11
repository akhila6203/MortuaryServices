import usePageTitle from "../hooks/usePageTitle.js";
import HeroSlider from "../components/home/HeroSlider.jsx";
import ServicesSection from "../components/home/ServicesSection.jsx";
import AboutSection from "../components/home/AboutSection.jsx";
import WhyChooseUs from "../components/home/WhyChooseUs.jsx";
import ProcessSection from "../components/home/ProcessSection.jsx";
import AreasSection from "../components/home/AreasSection.jsx";
import FAQSection from "../components/home/FAQSection.jsx";
import BlogsPreview from "../components/home/BlogsPreview.jsx";
import CallToAction from "../components/common/CallToAction.jsx";

export default function Home() {
  usePageTitle();
  return (
    <>
      <HeroSlider />
      <ServicesSection />
      <AboutSection />
      <WhyChooseUs />
      <ProcessSection />
      <AreasSection />
      <FAQSection />
      <BlogsPreview />
      <CallToAction />
    </>
  );
}
