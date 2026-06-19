import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoIosMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { useStoreContext } from "../contextApi/ContextApi";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { token, setToken } = useStoreContext();

  const [navbarOpen, setNavbarOpen] = useState(false);

  const onLogOutHandler = () => {
    setToken(null);
    localStorage.removeItem("JWT_TOKEN");
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#030712]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 lg:px-14">
        <div className="h-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/">
            <h1 className="text-3xl font-bold text-white">
              Shrink
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                It
              </span>
            </h1>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8">
            <li>
              <Link
                to="/"
                className={`transition duration-300 ${
                  location.pathname === "/"
                    ? "text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className={`transition duration-300 ${
                  location.pathname === "/about"
                    ? "text-white"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                About
              </Link>
            </li>

            {token && (
              <li>
                <Link
                  to="/dashboard"
                  className={`transition duration-300 ${
                    location.pathname === "/dashboard"
                      ? "text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Dashboard
                </Link>
              </li>
            )}
          </ul>

          {/* Right Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {!token ? (
              <>
                <Link
                  to="/login"
                  className="text-slate-300 hover:text-white transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 rounded-xl text-white font-medium hover:scale-105 transition-all duration-300"
                >
                  Get Started
                </Link>
              </>
            ) : (
              <button
                onClick={onLogOutHandler}
                className="bg-red-500/10 border border-red-500/30 text-red-400 px-5 py-2.5 rounded-xl hover:bg-red-500/20 transition"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setNavbarOpen(!navbarOpen)}
            className="md:hidden text-white text-3xl"
          >
            {navbarOpen ? <RxCross2 /> : <IoIosMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {navbarOpen && (
          <div className="md:hidden pb-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col gap-4">
              
              <Link
                to="/"
                onClick={() => setNavbarOpen(false)}
                className="text-slate-300 hover:text-white"
              >
                Home
              </Link>

              <Link
                to="/about"
                onClick={() => setNavbarOpen(false)}
                className="text-slate-300 hover:text-white"
              >
                About
              </Link>

              {token && (
                <Link
                  to="/dashboard"
                  onClick={() => setNavbarOpen(false)}
                  className="text-slate-300 hover:text-white"
                >
                  Dashboard
                </Link>
              )}

              {!token ? (
                <>
                  <Link
                    to="/login"
                    className="text-slate-300 hover:text-white"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-center py-3 rounded-xl text-white font-medium"
                  >
                    Get Started
                  </Link>
                </>
              ) : (
                <button
                  onClick={onLogOutHandler}
                  className="bg-red-500/10 border border-red-500/30 text-red-400 py-3 rounded-xl"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;