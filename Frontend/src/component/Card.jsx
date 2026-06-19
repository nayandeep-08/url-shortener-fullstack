import React from "react";
import { motion } from "framer-motion";

const Card = ({ title, desc }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-7 transition-all duration-300"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-500/10 to-purple-600/0 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

      {/* Top Icon */}
      <div className="relative z-10 w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-2xl mb-6">
        ⚡
      </div>

      {/* Title */}
      <h2 className="relative z-10 text-white text-xl font-bold mb-3">
        {title}
      </h2>

      {/* Description */}
      <p className="relative z-10 text-slate-400 leading-relaxed text-sm">
        {desc}
      </p>

      {/* Bottom Line */}
      <div className="relative z-10 mt-6 h-[2px] w-0 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-500"></div>
    </motion.div>
  );
};

export default Card;