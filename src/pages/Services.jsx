import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageBanner from "../components/layout/PageBanner";
import Benefits from "../components/home/Benefits";
import FAQ from "../components/home/FAQ";
import AppointmentForm from "../components/home/AppointmentForm";
import { services } from "../data/services";
import heroOne from "../assets/heroOne.png";

function ServicesGrid() {
  return (
    <section className=" py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-4">
          <hr className="w-16 border border-[#594a66]" />
          <span className=" text-[#594a66] font-[300] text-[18px]">
            Our Services
          </span>
        </div>
        <h2 className="mt-6 text-[#594a66] text-3xl md:text-[52px] font-[200] leading-snug">
          What Services We Offer
        </h2>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-gradient-to-r from-[#A88AD8] to-[#FF8AD8] p-[1px] group cursor-pointer transition-all duration-300"
            >
              <div className="rounded-2xl bg-white group-hover:bg-[#594A66] transition-colors duration-300 p-6 flex flex-col items-start">
                <h3 className="text-[#594a66] group-hover:text-white text-[32px] font-[200] mb-4">
                  {service.title}
                </h3>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-80 object-cover rounded-lg mb-6"
                />
                <Link
                  to={service.slug}
                  className="px-6 py-2  text-[#594a66] group-hover:text-white rounded-full text-[20px] font-[200] transition-all duration-300 "
                >
                  Read More
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BannerImage() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true }}
      className="w-full overflow-hidden"
    >
      <img
        src={heroOne}
        alt="Banner Image"
        className="w-full h-[60vh] md:h-[80vh] object-cover"
      />
    </motion.div>
  );
}

export default function Services() {
  return (
    <section className="">
      <PageBanner
        title="Services & Specialties"
        subtitle="Explore the areas I specialize in and discover how therapy can support your growth and healing."
      />
      <ServicesGrid />
      <Benefits />
      <BannerImage />
      <FAQ />
      <AppointmentForm />
    </section>
  );
}
