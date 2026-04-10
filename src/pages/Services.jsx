import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageBanner from "../components/layout/PageBanner";
import { services } from "../data/services";

export default function Services() {
  return (
    <>
      <PageBanner
        title="Our Services"
        subtitle="Explore the areas I specialize in and discover how therapy can support your growth and healing."
        path={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, i) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Link to={`/services/${service.slug}`}>
                  <div className="overflow-hidden rounded-2xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="mt-4 text-xl font-[300] text-[#594A66]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[#0009] text-sm leading-relaxed">
                    {service.shortDescription}
                  </p>
                  <span className="mt-3 inline-block text-[#594A66] font-medium text-sm hover:underline">
                    Learn More &rarr;
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
