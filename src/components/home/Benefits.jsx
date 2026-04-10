import { motion } from "framer-motion";
import { Heart, ShieldCheck } from "lucide-react";

export default function Benefits() {
  return (
    <section className="py-20 bg-[#594A66]">
      <div className="max-w-7xl mx-auto px-6 text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="flex items-center gap-4">
              <hr className="w-16 border-[1px] border-white" />
              <h3 className="text-[18px] font-[300]">Our Benefits</h3>
            </div>
            <h2 className="text-3xl md:text-[52px] mt-6 font-[200] leading-tight">
              Why People Trust Therapy Approach
            </h2>
            <p className="mt-4 max-w-xl text-[#fff9]">
              Compassionate care, evidence-based methods, and a safe, supportive
              space where healing becomes possible. We help you grow
              emotionally, rebuild balance, and find clarity with guidance
              tailored to your unique journey.
            </p>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-[1fr_1.6fr] gap-16 items-start">
          <div className="space-y-10">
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
      </div>
    </section>
  );
}
