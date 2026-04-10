import PageBanner from "../components/layout/PageBanner";
import AboutSection from "../components/home/AboutSection";
import Approach from "../components/home/Approach";
import HowItWorks from "../components/home/HowItWorks";
import Testimonials from "../components/home/Testimonials";
import AppointmentForm from "../components/home/AppointmentForm";

export default function About() {
  return (
    <>
      <PageBanner title="About Us" />
      <AboutSection />
      <Approach />
      <HowItWorks />
      <Testimonials />
      <AppointmentForm />
    </>
  );
}
