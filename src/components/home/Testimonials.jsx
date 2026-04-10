import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    desc: "This guidance completely shifted my perspective. I now feel more confident and emotionally grounded.",
    name: "Aarav Patel",
  },
  {
    desc: "Every session gave me clarity and powerful insights. Truly life-changing support!",
    name: "Sara Williams",
  },
  {
    desc: "I've grown so much mentally and emotionally. The process was gentle, supportive, and effective.",
    name: "Nikhil Verma",
  },
  {
    desc: "The experience was transformative. I feel empowered and ready for new challenges.",
    name: "Priya Sharma",
  },
  {
    desc: "Supportive, structured, and insightful — highly recommend their sessions.",
    name: "Rahul Mehta",
  },
  {
    desc: "The care and professionalism exceeded my expectations. Truly grateful.",
    name: "Ananya Gupta",
  },
];

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(testimonials.length / perPage);

  useEffect(() => {
    const timer = setInterval(() => {
      setPage((p) => (p >= totalPages - 1 ? 0 : p + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [totalPages]);

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-4">
          <hr className="w-16 border border-[#594a66]" />
          <span className="text-[18px] text-[#594a66] font-[300]">
            Client Testimonials
          </span>
        </div>
        <h2 className="mt-6 text-[#594a66] text-3xl md:text-[52px] font-[200] leading-snug">
          You are in good company
        </h2>
        <p className="mt-4 text-[#594a66] max-w-2xl mx-auto text-sm md:text-[14px] font-[400]">
          Hear from individuals who experienced real transformation and
          meaningful growth through our guided sessions.
        </p>

        <div className="mt-14 overflow-hidden relative">
          <motion.div
            key={page}
            initial={{ x: 300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ duration: 0.6 }}
            className="flex gap-8"
          >
            {testimonials
              .slice(page * perPage, page * perPage + perPage)
              .map((t, i) => (
                <motion.div
                  key={i}
                  className="bg-white rounded-2xl shadow-xl p-8 md:p-10 text-left flex-1"
                >
                  <p className="text-[#594a66] font-[400] leading-relaxed text-[18px]">
                    &ldquo;{t.desc}&rdquo;
                  </p>
                  <h4 className="mt-6 font-[200] text-[#594A66] text-[20px]">
                    {t.name}
                  </h4>
                </motion.div>
              ))}
          </motion.div>

          <div className="mt-8 flex justify-center gap-3">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  page === i ? "bg-[#594a66] scale-125" : "bg-[#594a66]/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
