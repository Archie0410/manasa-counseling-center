import Hero from "../components/home/Hero";
import WhoAmI from "../components/home/WhoAmI";
import ServicesPreview from "../components/home/ServicesPreview";
import Benefits from "../components/home/Benefits";
import CaseStudies from "../components/home/CaseStudies";
import Approach from "../components/home/Approach";
import HowItWorks from "../components/home/HowItWorks";
import Testimonials from "../components/home/Testimonials";
import AppointmentForm from "../components/home/AppointmentForm";

export default function Home() {
  return (
    <>
      <Hero />
      <WhoAmI />
      <ServicesPreview />
      <Benefits />
      <CaseStudies />
      <Approach />
      <HowItWorks />
      <Testimonials />
      <AppointmentForm />
    </>
  );
}
