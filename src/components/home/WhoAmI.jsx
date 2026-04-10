import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function WhoAmI() {
  return (
    <section id="about" className="py-20 overflow-x-hidden">
      <div className="max-w-8xl mx-auto px-5 md:px-10">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-3 justify-center">
            <span className="block w-20 h-[1px] bg-[#594A66]" />
            <h3 className="text-lg font-light text-[#594A66]">Who Am I</h3>
          </div>
          <h2 className="mt-6 text-3xl md:text-5xl font-extralight text-[#45494F] leading-tight max-w-7xl mx-auto">
            Meaningful support, grounded in clarity, compassion, and
            evidence-based care.
          </h2>
        </div>

        <div className="flex justify-center p-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="max-w-4xl text-center"
          >
            <h4 className="text-xl md:text-[32px] font-extralight text-[#594a66] mb-4">
              Helping you find clarity, strength, and direction
            </h4>
            <p className="text-[#0009] leading-relaxed mb-8 text-base md:text-[16px] font-[400]">
              With over 15 years of experience in the mental health field across
              India and the U.S., I offer a warm, supportive, and structured
              approach. I help individuals, couples, and families navigate
              anxiety, stress, relationship challenges, emotional struggles, and
              life transitions. My work is grounded in REBT, SFBT, and
              CBT—approaches that focus on clarity, practical solutions, and
              meaningful progress.
              <br />
              <br />
              My goal is simple: to create a safe space where you feel
              understood, supported, and empowered to move toward a life that
              feels balanced, purposeful, and fulfilling.
            </p>
            <motion.button
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-[#594A66] text-white px-8 py-4 rounded-full font-[300] shadow-md hover:bg-[#45494F] transition"
            >
              <Link to="/about">More About Me</Link>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
