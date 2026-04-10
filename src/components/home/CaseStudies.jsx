import { motion } from "framer-motion";
import happy03 from "../../assets/happy_03.jpg";
import happy04 from "../../assets/happy_04.png";
import happy07 from "../../assets/happy_07.png";

const cases = [
  {
    id: "01",
    title: "Overcoming Anxiety & Regaining Self-Belief",
    desc: "A young professional experiencing constant worry and panic episodes learned grounding skills, reframing techniques, and emotional regulation tools — helping them restore confidence and return to daily life with clarity.",
    img: happy03,
  },
  {
    id: "02",
    title: "Rebuilding Trust in Relationships",
    desc: "A couple struggling with communication and recurring conflict discovered healthier patterns of expression, practiced empathy-based listening, and rebuilt trust through structured therapeutic guidance.",
    img: happy04,
  },
  {
    id: "03",
    title: "Healing Emotional Wounds & Moving Forward",
    desc: "Through trauma-sensitive CBT and supportive dialogue, the client worked through long-held emotional triggers, learned to identify patterns, and built coping strategies that strengthened resilience and self-compassion.",
    img: happy07,
  },
];

export default function CaseStudies() {
  return (
    <section className="py-20 bg-[#F8F6FB]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-6">
          <hr className="w-16 border-[1px] border-[#45494f]" />
          <h2 className="text-[18px] md:text-[18px] font-[300] text-[#45494f]">
            Case Study's
          </h2>
        </div>
        <h3 className="text-3xl md:text-[52px] font-[200] text-[#45494f] max-w-3xl mb-16">
          Real Stories of Transformation Through Therapy
        </h3>

        <div className="space-y-12">
          {cases.map((item, i) => (
            <div key={i}>
              <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-[24px] font-bold text-[#594A66] opacity-70 min-w-[60px]"
                >
                  {item.id}
                </motion.span>

                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex-1"
                >
                  <h4 className="text-2xl font-[200] text-[#594a66]">
                    {item.title}
                  </h4>
                  <p className="text-[#0009] mt-3 max-w-lg">{item.desc}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ scale: 1.03 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="relative group min-w-[300px]"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="rounded-2xl shadow-md w-full h-56 object-cover transition-all duration-300 opacity-0 group-hover:opacity-100"
                  />
                  <motion.button
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 flex justify-center items-center"
                  >
                    <span className="bg-[#594A66] text-white px-6 py-3 rounded-full shadow-lg text-sm font-medium opacity-0 group-hover:opacity-100 transition">
                      Click Now
                    </span>
                  </motion.button>
                </motion.div>
              </div>
              <hr className="border-dashed border-gray-300 mt-12" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
