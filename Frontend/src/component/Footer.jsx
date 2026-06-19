import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative border-t border-white/10 bg-[#030712] overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute left-0 bottom-0 w-72 h-72 bg-blue-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute right-0 top-0 w-72 h-72 bg-purple-600/10 blur-[120px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-14 py-16">
        
        {/* Top Section */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              Shrink
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                It
              </span>
            </h2>

            <p className="text-slate-400 mt-4 leading-relaxed">
              Create short links, monitor analytics, and grow your audience
              with a fast and reliable URL shortening platform.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Product
            </h3>

            <ul className="space-y-3 text-slate-400">
              <li className="hover:text-white transition cursor-pointer">
                Features
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Analytics
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Dashboard
              </li>
              <li className="hover:text-white transition cursor-pointer">
                API Access
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Company
            </h3>

            <ul className="space-y-3 text-slate-400">
              <li className="hover:text-white transition cursor-pointer">
                About Us
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Contact
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Terms of Service
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Connect
            </h3>

            <div className="flex gap-4">
              <a
                href="#"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-500 transition"
              >
                <FaGithub size={18} />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-500 transition"
              >
                <FaLinkedin size={18} />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-500 transition"
              >
                <FaTwitter size={18} />
              </a>

              <a
                href="#"
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-500 transition"
              >
                <FaInstagram size={18} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <p className="text-slate-500 text-sm">
            © 2026 ShrinkIt. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm text-slate-500">
            <span className="hover:text-white cursor-pointer transition">
              Privacy
            </span>

            <span className="hover:text-white cursor-pointer transition">
              Terms
            </span>

            <span className="hover:text-white cursor-pointer transition">
              Cookies
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;