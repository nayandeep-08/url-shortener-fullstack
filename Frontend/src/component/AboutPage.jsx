import React from "react";
import { motion } from "framer-motion";
import {
FaLink,
FaChartLine,
FaShieldAlt,
FaRocket,
} from "react-icons/fa";

const features = [
{
icon: <FaLink />,
title: "Simple URL Shortening",
desc: "Generate clean, short and shareable URLs in seconds with a simple and intuitive interface.",
},
{
icon: <FaChartLine />,
title: "Powerful Analytics",
desc: "Track clicks, user engagement and performance insights through a modern analytics dashboard.",
},
{
icon: <FaShieldAlt />,
title: "Secure & Reliable",
desc: "Built with security and reliability in mind to ensure your links remain safe and accessible.",
},
{
icon: <FaRocket />,
title: "Fast Redirects",
desc: "Experience lightning-fast redirects and a seamless sharing experience for your audience.",
},
];

const AboutPage = () => {
return ( <div className="min-h-screen bg-[#030712] text-white relative overflow-hidden">


  {/* Background Glow */}
  <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-600/20 blur-[140px] rounded-full"></div>
  <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/20 blur-[140px] rounded-full"></div>

  <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-14 py-20">

    {/* Heading */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-slate-300">
        About ShrinkIt
      </span>

      <h1 className="text-5xl md:text-6xl font-bold mt-6">
        Modern URL
        <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          {" "}Shortening
        </span>
      </h1>

      <p className="max-w-3xl mx-auto mt-6 text-slate-400 text-lg">
        ShrinkIt helps individuals, creators and businesses create
        short links, manage URLs and monitor performance through
        a modern and powerful dashboard.
      </p>
    </motion.div>

    {/* Feature Cards */}
    <div className="grid md:grid-cols-2 gap-8 mt-20">

      {features.map((feature, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 hover:border-blue-500/30 transition-all duration-300"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center text-2xl mb-6">
            {feature.icon}
          </div>

          <h2 className="text-2xl font-bold mb-3">
            {feature.title}
          </h2>

          <p className="text-slate-400 leading-relaxed">
            {feature.desc}
          </p>
        </motion.div>
      ))}

    </div>

    {/* Bottom Section */}
    <div className="mt-24 text-center">
      <h2 className="text-4xl font-bold">
        Built For Simplicity & Speed
      </h2>

      <p className="max-w-2xl mx-auto mt-5 text-slate-400">
        Whether you're sharing links on social media, tracking campaigns,
        or managing URLs for your business, ShrinkIt provides everything
        you need in one clean and fast platform.
      </p>
    </div>

  </div>
</div>


);
};

export default AboutPage;
