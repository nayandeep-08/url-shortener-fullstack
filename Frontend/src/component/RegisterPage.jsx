import React, { useState } from "react";
import { useForm } from "react-hook-form";
import TextField from "./TextField";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
    mode: "onTouched",
  });

  const registerHandler = async (data) => {
    setLoader(true);

    try {
      await api.post("/api/auth/public/register", data);

      reset();
      toast.success("Registration Successful!");
      navigate("/login");
    } catch (error) {
      console.log(error);
      toast.error("Registration Failed!");
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] flex justify-center items-center px-4 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-600/20 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/20 blur-[140px] rounded-full"></div>

      <form
        onSubmit={handleSubmit(registerHandler)}
        className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8"
      >
        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-white">
            Create Account
          </h1>

          <p className="text-slate-400 mt-3">
            Join ShrinkIt and start managing your links.
          </p>

        </div>

        <div className="flex flex-col gap-5">

          <TextField
            label="Username"
            required
            id="username"
            type="text"
            message="Username is required"
            placeholder="Enter username"
            register={register}
            errors={errors}
          />

          <TextField
            label="Email"
            required
            id="email"
            type="email"
            message="Email is required"
            placeholder="Enter email"
            register={register}
            errors={errors}
          />

          <TextField
            label="Password"
            required
            id="password"
            type="password"
            message="Password is required"
            placeholder="Enter password"
            register={register}
            min={6}
            errors={errors}
          />

        </div>

        <button
          disabled={loader}
          type="submit"
          className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 py-3 rounded-xl font-semibold text-white hover:scale-[1.02] transition-all duration-300"
        >
          {loader ? "Creating Account..." : "Create Account"}
        </button>

        <p className="text-center text-slate-400 mt-6">
          Already have an account?
          <Link
            to="/login"
            className="text-blue-400 ml-2 hover:text-blue-300"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;