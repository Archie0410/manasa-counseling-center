import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import heroTwo from "../../assets/heroTwo.png";

const benefits = [
  {
    title: "Emotional Healing Support",
    desc: "Gentle, structured help to manage anxiety, stress, and overwhelming emotions.",
  },
  {
    title: "Personalized Therapy Plans",
    desc: "Every session is tailored to your unique challenges and pace.",
  },
  {
    title: "Experienced & Empathetic Experts",
    desc: "Certified therapists offering deep understanding and expertise.",
  },
  {
    title: "Long-Term Transformation",
    desc: "Build emotional resilience and clarity that lasts.",
  },
];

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
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <img
              src={heroTwo}
              alt="Therapy Room"
              className="rounded-3xl w-full h-[600px] md:h-[650px] object-cover"
            />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="flex items-start gap-6 p-6"
              >
                <div className="border-2 border-dotted border-[#A88AD844] rounded-full p-4">
                  <div className="bg-[#A88AD8] text-white rounded-full p-4 flex items-center justify-center w-20 h-20">
                    <Heart className="w-7 h-7" />
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-[200]">{benefit.title}</h4>
                  <p className="text-white/80 mt-1">{benefit.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
