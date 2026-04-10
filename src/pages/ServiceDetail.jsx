import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import PageBanner from "../components/layout/PageBanner";
import AppointmentForm from "../components/home/AppointmentForm";
import { services } from "../data/services";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-[200] text-[#594A66] mb-4">
            Service Not Found
          </h2>
          <Link to="/services" className="text-[#594A66] underline">
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageBanner
        title={service.title}
        subtitle={service.shortDescription}
        path={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      />

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full rounded-2xl shadow-lg object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-[200] text-[#594A66] mb-6">
                {service.title}
              </h2>
              <p className="text-[#0009] leading-relaxed mb-8">
                {service.longDescription}
              </p>

              <h3 className="text-xl font-[300] text-[#594A66] mb-4">
                Key Benefits
              </h3>
              <ul className="space-y-3 mb-8">
                {service.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                    <span className="text-[#0009]">{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="mt-20 grid md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg"
            >
              <h3 className="text-2xl font-[200] text-[#594A66] mb-4">
                How It Works
              </h3>
              <p className="text-[#0009] leading-relaxed">
                {service.howItWorks}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              viewport={{ once: true }}
              className="bg-[#F8F6FB] p-8 rounded-2xl"
            >
              <h3 className="text-2xl font-[200] text-[#594A66] mb-4">
                Why Choose This Therapy
              </h3>
              <p className="text-[#0009] leading-relaxed mb-4">
                {service.whyChooseTherapy}
              </p>
              <ul className="space-y-2">
                {service.whyChoosePoints.map((p, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#594A66] mt-0.5 shrink-0" />
                    <span className="text-[#0009]">{p}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <AppointmentForm />
    </>
  );
}
