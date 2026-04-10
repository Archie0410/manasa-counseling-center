import { motion } from "framer-motion";
import { Heart, ShieldCheck } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex flex-col justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <hr className="w-10 border border-[#594a66]" />
            <span className="text-[#594A66] font-[300] text-[18px]">
              About Us
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-6 text-3xl md:text-[52px] font-[200] leading-tight text-[#594A66] max-w-5xl"
          >
            I am Rajitha Pillai (Raji), practice is built on trust, compassion,
            and meaningful guidance. With a deep commitment to mental wellness, I
            help individuals gain clarity, build resilience, and live a peaceful,
            fulfilling life.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-6 text-[#0009]/70 text-base font-[400] leading-relaxed max-w-2xl"
          >
            Rajitha Pillai (Raji) has spent over 15 years helping individuals
            navigate emotional challenges with empathy and evidence-based care.
            Our mission is to provide a safe, supportive space where every person
            feels understood and empowered.
          </motion.p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-2">
                  <Heart className="w-6 h-6 text-[#45494f]" />
                  <h4 className="text-[26px] font-[200] text-[#45494f]">
                    Compassionate Support
                  </h4>
                </div>
                <p className="text-[#0009] text-base font-[200] mt-2">
                  Warm, personalized care designed to make every individual feel
                  seen, heard, and supported.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-[#45494f]" />
                  <h4 className="text-[26px] font-[200] text-[#45494f]">
                    Trusted Expertise
                  </h4>
                </div>
                <p className="text-[#594A66]/70 text-sm mt-2">
                  Trusted expertise backed by 15+ years of experience in
                  evidence-based therapy.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex items-center justify-center"
            >
              <div className="bg-white rounded-2xl shadow-lg border border-[#594A66]/10 px-8 py-10 text-center">
                <h3 className="text-4xl md:text-[103px] font-[200] text-[#594A66]">
                  15+
                </h3>
                <p className="text-[#45494f] text-base font-[500] mt-2">
                  Years of
                  <br />
                  Experience
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
