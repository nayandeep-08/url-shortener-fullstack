import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useStoreContext } from "../contextApi/ContextApi";

const LandingPage = () => {
const navigate = useNavigate();
const { token } = useStoreContext();

return ( <div className="min-h-screen bg-[#030712] text-white overflow-hidden relative">


  {/* Background Glow */}
  <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/20 blur-[150px] rounded-full"></div>
  <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/20 blur-[150px] rounded-full"></div>

  {/* Hero Section */}
  <section className="relative z-10 min-h-[85vh] flex items-center justify-center px-6 lg:px-14">

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="text-center"
    >
      <div className="inline-flex px-4 py-2 rounded-full border border-slate-700 bg-slate-900/60 mb-8">
        <span className="text-sm text-slate-300">
          🚀 Smart URL Shortener Platform
        </span>
      </div>

      <h1 className="font-bold leading-tight text-5xl md:text-7xl">
        Free.
        <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Fast.
        </span>
        No Ads.
      </h1>

      <p className="max-w-2xl mx-auto mt-8 text-slate-400 text-lg">
        Shorten long URLs instantly and manage all your links
        from one powerful dashboard.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-xl font-semibold text-white hover:scale-105 transition-all duration-300 shadow-lg shadow-blue-500/20"
        >
          Manage Links
        </button>

        <button
          onClick={() =>
            navigate("/dashboard?create=true")
          }
          className="border border-white/10 bg-white/5 backdrop-blur-xl px-8 py-4 rounded-xl font-semibold text-white hover:bg-white/10 transition-all duration-300"
        >
          Create Short Link
        </button>

      </div>

      {/* Features Row */}
      <div className="flex justify-center gap-8 mt-10 text-slate-400 text-sm flex-wrap">
        <span>✓ Free Forever</span>
        <span>✓ No Ads</span>
        <span>✓ Fast Redirects</span>
        <span>✓ Secure Links</span>
      </div>

    </motion.div>
  </section>

</div>


);
};

export default LandingPage;
