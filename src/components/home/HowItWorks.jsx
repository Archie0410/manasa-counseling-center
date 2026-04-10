import { motion } from "framer-motion";
import { Search, Zap, LifeBuoy, TrendingUp } from "lucide-react";
import happy04 from "../../assets/happy_04.png";

const steps = [
  {
    icon: Search,
    title: "Understanding",
    desc: "We analyze your goals and define your path clearly.",
  },
  {
    icon: Zap,
    title: "Action",
    desc: "You begin guided sessions with practical steps.",
  },
  {
    icon: LifeBuoy,
    title: "Support",
    desc: "We provide insights, check-ins, and direction.",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    desc: "You achieve clarity, confidence, and results.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#594A66] py-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 px-6 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src={happy04}
            alt="How it works"
            className="w-full rounded-2xl shadow-2xl object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4">
            <hr className="w-14 border border-white" />
            <span className="text-white font-[300] text-[18px]">
              How It Works
            </span>
          </div>
          <h2 className="mt-4 text-white text-2xl md:text-[52px] font-[200] leading-snug max-w-xl">
            A simple, structured process designed to guide you toward clarity
            and growth
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
              >
                <div className="border-2 border-dotted border-[#A88AD844] rounded-full p-4">
                  <div className="bg-[#A88AD8] text-white rounded-full p-4 flex items-center justify-center w-20 h-20">
                    <step.icon className="w-7 h-7" />
                  </div>
                </div>
                <div className="pt-1">
                  <h3 className="text-[20px] font-[200] text-white">
                    {step.title}
                  </h3>
                  <p className="text-white font-[400] text-sm mt-1 max-w-xs">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
