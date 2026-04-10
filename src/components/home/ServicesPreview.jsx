import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import happy01 from "../../assets/happy_01.png";
import happy02 from "../../assets/happy_02.png";
import happy05 from "../../assets/happy_05.png";

const previewServices = [
  { title: "Anxiety", img: happy01 },
  { title: "Depression Support", img: happy02 },
  { title: "Relationship Counseling", img: happy05 },
];

export default function ServicesPreview() {
  return (
    <section
      className="py-20 overflow-x-hidden"
      style={{ backgroundColor: "#594A66" }}
    >
      <div className="max-w-7xl mx-auto px-5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-14">
          <div>
            <div className="flex items-center gap-4">
              <span className="block w-20 h-[1px] bg-[#fff]" />
              <h3 className="text-white text-lg md:text-xl font-[300] tracking-wide">
                Our Services
              </h3>
            </div>
            <h2 className="text-3xl md:text-[52px] text-white font-[200] leading-tight mt-5 max-w-2xl">
              Helping You Overcome Emotional &amp; Mental Challenges
            </h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 md:mt-0 inline-flex items-center text-[#fff] px-6 py-4 font-medium border-white border rounded-full hover:bg-gray-100 hover:text-[#594A66] transition"
          >
            <Link to="/services">Explore Services</Link>
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {previewServices.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="relative group"
            >
              <Link to="/services">
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-96 object-cover rounded-xl transition-all duration-500 group-hover:scale-110"
                  />
                </div>
                <h4 className="text-white text-[24px] font-[200] mt-3">
                  {service.title}
                </h4>
                <motion.button
                  initial={{ opacity: 0, scale: 0.7 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <motion.div
                    className="bg-white text-[#594A66] font-semibold px-5 py-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                  >
                    Click Now
                  </motion.div>
                </motion.button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
