import Hero from "../components/home/Hero";
import WhoAmI from "../components/home/WhoAmI";
import ServicesPreview from "../components/home/ServicesPreview";
import CaseStudies from "../components/home/CaseStudies";
import Benefits from "../components/home/Benefits";
import FAQ from "../components/home/FAQ";
import AppointmentForm from "../components/home/AppointmentForm";

export default function Home() {
  return (
    <div>
      <Hero />
      <WhoAmI />
      <ServicesPreview />
      <CaseStudies />
      <Benefits />
      <FAQ />
      <AppointmentForm />
    </div>
  );
}
