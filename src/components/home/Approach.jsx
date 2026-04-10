import { motion } from "framer-motion";
import { Target, Eye, TrendingUp } from "lucide-react";
import heroTwo from "../../assets/heroTwo.png";

export default function Approach() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center gap-4"
        >
          <hr className="w-14 border border-[#594A66]" />
          <span className="text-[18px] text-[#594A66] font-[300]">
            Approach
          </span>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 px-6">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center"
        >
          <h2 className="text-3xl md:text-[52px] font-[200] text-[#594A66] leading-tight">
            A thoughtful, compassionate path
            <br /> to healing and growth
          </h2>

          <div className="mt-10 bg-white p-6 md:p-8 rounded-2xl shadow-lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="pb-6 border-b"
            >
              <div className="flex items-center gap-3">
                <Target className="w-7 h-7 text-[#45494f]" />
                <h3 className="text-[24px] font-[200] text-[#45494f]">
                  Our Mission
                </h3>
              </div>
              <p className="mt-2 text-[#0009] text-base font-[400] leading-relaxed">
                To empower individuals with clarity, emotional strength, and
                meaningful growth through personalized support and proven
                methods.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              viewport={{ once: true }}
              className="py-6 border-b"
            >
              <div className="flex items-center gap-3">
                <Eye className="w-7 h-7 text-[#45494f]" />
                <h3 className="text-[24px] font-[200] text-[#45494f]">
                  Our Vision
                </h3>
              </div>
              <p className="mt-2 text-[#0009] text-base font-[400] leading-relaxed">
                To create a world where emotional well-being is accessible,
                understood, and embraced as a vital part of life.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              viewport={{ once: true }}
              className="pt-6"
            >
              <div className="flex items-center gap-3">
                <TrendingUp className="w-7 h-7 text-[#45494f]" />
                <h3 className="text-[24px] font-[200] text-[#45494f]">
                  Our Goals
                </h3>
              </div>
              <p className="mt-2 text-[#0009] text-base font-[400] leading-relaxed">
                To guide individuals toward confidence, inner peace, and
                long-term transformation through consistent support and
                growth-focused strategies.
              </p>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src={heroTwo}
            alt="Approach"
            className="w-full rounded-2xl shadow-lg object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
