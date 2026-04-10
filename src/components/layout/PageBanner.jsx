import { motion } from "framer-motion";

export default function PageBanner({ title, subtitle }) {
  return (
    <section
      className={`
        min-h-[80vh] 
        pt-[120px] md:pt-[140px] 
        flex items-center justify-center
        bg-gradient-to-br from-[#FBF6F2] via-[#E8DFF5] to-[#D1C0E8]
      `}
    >
      <div className="text-center max-w-4xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-3xl md:text-[72px] font-[200] text-[#594a66]"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-4 text-[#594A66]/70 text-base md:text-xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
