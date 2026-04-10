import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, Mail } from "lucide-react";

const faqs = [
  {
    number: "01",
    question: "How do I schedule my first therapy session?",
    answer:
      "You can book your session through a quick phone call, a simple email, or by submitting the appointment form on our website. We will guide you through the next steps smoothly.",
  },
  {
    number: "02",
    question: "What concerns can I discuss in therapy?",
    answer:
      "We help with anxiety, stress, relationship issues, low self-worth, emotional overwhelm, trauma recovery, and overall mental wellness. Every session is tailored to your unique needs.",
  },
  {
    number: "03",
    question: "Do you offer online therapy sessions?",
    answer:
      "Yes, we provide secure, confidential online sessions so you can receive support from the comfort of your home.",
  },
  {
    number: "04",
    question: "Is everything I share kept confidential?",
    answer:
      "Absolutely. Your privacy is our priority. All sessions follow strict ethical and professional confidentiality guidelines.",
  },
  {
    number: "05",
    question: "How long does each therapy session last?",
    answer:
      "A typical therapy session lasts between 50-60 minutes, depending on the type of therapy and your individual needs.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const toggle = (idx) => {
    setOpen(open === idx ? null : idx);
  };

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-4">
            <hr className="w-16 border-[1px] border-[#594A66]" />
            <h3 className="text-[18px] font-[300] text-[#594A66]">Our FAQ</h3>
          </div>
          <h2 className="text-4xl md:text-[52px] font-[200] mt-4 text-gray-900">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-6">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="border-b border-dashed border-gray-300 pb-6"
              >
                <div
                  className="flex justify-between items-start cursor-pointer"
                  onClick={() => toggle(i)}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl font-[200] text-[#45494f]">
                      {faq.number}
                    </span>
                    <h4 className="text-[24px] font-[200] text-[#45494f]">
                      {faq.question}
                    </h4>
                  </div>
                  <button className="text-[#594A66]">
                    {open === i ? <Minus size={28} /> : <Plus size={28} />}
                  </button>
                </div>
                {open === i && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 text-[#45494f] pl-16"
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </div>
            ))}
          </div>

          <div className="bg-[#594A66] text-white rounded-3xl p-8 shadow-lg h-fit">
            <h3 className="text-2xl font-[200] mb-4">Need More Clarity?</h3>
            <p className="text-white/80 mb-6 font-[200]">
              We&rsquo;re here to support you. Reach out anytime for guidance,
              questions, or help getting started.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-6 h-6" />
                <span className="text-lg font-[200]">
                  info@manasacounselingcenter.com
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
