import PageBanner from "../components/layout/PageBanner";
import WhoAmI from "../components/home/WhoAmI";
import Approach from "../components/home/Approach";
import HowItWorks from "../components/home/HowItWorks";
import Testimonials from "../components/home/Testimonials";
import AppointmentForm from "../components/home/AppointmentForm";

export default function About() {
  return (
    <>
      <PageBanner title="About Us" />
      <WhoAmI />
      <Approach />
      <HowItWorks />
      <Testimonials />
      <AppointmentForm />
    </>
  );
}
