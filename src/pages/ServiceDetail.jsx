import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Target } from "lucide-react";
import PageBanner from "../components/layout/PageBanner";
import FAQ from "../components/home/FAQ";
import AppointmentForm from "../components/home/AppointmentForm";
import { services } from "../data/services";

function ServiceContent({ service }) {
  return (
    <div className="flex-1 flex flex-col gap-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <img
          src={service.image}
          alt={service.title}
          className="w-full rounded-3xl mb-6 object-cover"
        />
        <h1 className="text-3xl md:text-4xl font-[300] text-[#594A66] mb-4">
          {service.title}
        </h1>
        <p className="text-[#594A66]/90 leading-relaxed">
          {service.longDescription}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h3 className="text-2xl md:text-3xl font-semibold text-[#594A66] mb-4">
          Key Benefits
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {service.benefits.map((b, i) => (
            <div key={i} className="flex items-start gap-3">
              <Heart className="w-6 h-6 text-[#A88AD8]" />
              <p className="text-[#594A66]/90">{b}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        viewport={{ once: true }}
      >
        <h3 className="text-2xl md:text-3xl font-semibold text-[#594A66] mb-4">
          How It Works
        </h3>
        <p className="text-[#594A66]/85 leading-relaxed">
          {service.howItWorks}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        <motion.div
          className="bg-white rounded-2xl p-6 shadow-lg flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <Target className="w-8 h-8 text-[#A88AD8] mb-3" />
          <h4 className="font-semibold text-lg mb-2">Focused & Tailored</h4>
          <p className="text-[#594A66]/80 text-sm">
            Structured techniques designed for your emotional well-being.
          </p>
        </motion.div>
        <motion.div
          className="bg-white rounded-2xl p-6 shadow-lg flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <Heart className="w-8 h-8 text-[#A88AD8] mb-3" />
          <h4 className="font-semibold text-lg mb-2">Compassionate Support</h4>
          <p className="text-[#594A66]/80 text-sm">
            A safe, warm environment to help you grow confidently.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        viewport={{ once: true }}
        className="mt-12"
      >
        <h3 className="text-2xl md:text-3xl font-semibold text-[#594A66] mb-4">
          Why Choose This Therapy?
        </h3>
        <p className="text-[#594A66]/80 mb-6">{service.whyChooseTherapy}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {service.whyChoosePoints.map((p, i) => (
            <div key={i} className="flex items-start gap-3">
              <Heart className="w-6 h-6 text-[#A88AD8]" />
              <p className="text-[#594A66]/90">{p}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function ServiceSidebar({ currentSlug }) {
  return (
    <div className="w-full md:w-[28%] bg-[#FBF6F2] p-6 rounded-2xl shadow-lg h-max sticky top-24">
      <h3 className="text-2xl font-semibold text-[#594A66] mb-4">
        Other Services
      </h3>
      <div className="flex flex-col gap-3">
        {services
          .filter((s) => s.slug !== currentSlug)
          .map((s, i) => (
            <Link
              key={i}
              to={`/services/${s.slug}`}
              className="text-[#594A66]/90 hover:text-[#A88AD8] transition-colors border-b border-[#A88AD8]/20 pb-2"
            >
              {s.title}
            </Link>
          ))}
      </div>
    </div>
  );
}

function ServiceDetailContent() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="py-40 text-center text-2xl text-[#594A66]">
        Service not found.
      </div>
    );
  }

  return (
    <>
      <PageBanner title={service.title} />
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-12">
          <ServiceContent service={service} />
          <ServiceSidebar currentSlug={slug} />
        </div>
      </section>
    </>
  );
}

export default function ServiceDetail() {
  return (
    <>
      <ServiceDetailContent />
      <FAQ />
      <AppointmentForm />
    </>
  );
}
