import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import heroOne from "../../assets/heroOne.png";
import heroTwo from "../../assets/heroTwo.png";
import heroThree from "../../assets/heroThree.png";

const slides = [
  {
    img: heroOne,
    line1: "Healing begins with clarity, support, and the right guidance",
    line2: " One meaningful step at a time",
  },
  {
    img: heroTwo,
    line1: "Healing begins with clarity, support, and the right guidance",
    line2: " One meaningful step at a time",
  },
  {
    img: heroThree,
    line1: "Healing begins with clarity, support, and the right guidance",
    line2: " One meaningful step at a time",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-[50vh] md:h-[100vh]">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slides[current].img})` }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-[#594A66]/40" />

      <div className="absolute bottom-16 left-5 md:left-20 z-10 text-white max-w-3xl">
        <motion.p
          key={`line1-${current}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-lg md:text-[18px] font-[300] mb-2"
        >
          {slides[current].line1}
        </motion.p>
        <motion.h2
          key={`line2-${current}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl md:text-[82px] font-[400] leading-tight"
        >
          {slides[current].line2}
        </motion.h2>
      </div>

      <div className="absolute bottom-6 right-6 z-10 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${
              current === i ? "bg-white scale-125" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
