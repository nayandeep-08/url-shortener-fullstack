import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/api";
import TextField from "./TextField";
import { useStoreContext } from "../contextApi/ContextApi";

const LoginPage = () => {
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  const { setToken } = useStoreContext();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onTouched",
  });

  const loginHandler = async (data) => {
    setLoader(true);

    const loadingToast = toast.loading(
      "Starting server... Please wait."
    );

    try {
      const { data: response } = await api.post(
        "/api/auth/public/login",
        data
      );

      toast.dismiss(loadingToast);

      setToken(response.token);
      localStorage.setItem(
        "JWT_TOKEN",
        JSON.stringify(response.token)
      );

      toast.success("Login Successful!");
      reset();
      navigate("/dashboard");
    } catch (error) {
      toast.dismiss(loadingToast);

      toast.error(
        "Login failed. Server may still be waking up. Please try again."
      );

      console.log(error);
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] flex justify-center items-center px-4 relative overflow-hidden">

      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-600/20 blur-[140px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-600/20 blur-[140px] rounded-full"></div>

      <form
        onSubmit={handleSubmit(loginHandler)}
        className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">
            Welcome Back
          </h1>

          <p className="text-slate-400 mt-3">
            Login to manage your links and analytics.
          </p>
        </div>

        <div className="flex flex-col gap-5">
          <TextField
            label="Username"
            required
            id="username"
            type="text"
            message="*Username is required"
            placeholder="Enter username"
            register={register}
            errors={errors}
          />

          <TextField
            label="Password"
            required
            id="password"
            type="password"
            message="*Password is required"
            placeholder="Enter password"
            register={register}
            min={6}
            errors={errors}
          />
        </div>

        <button
          disabled={loader}
          type="submit"
          className="
            w-full
            mt-6
            bg-gradient-to-r
            from-blue-600
            to-purple-600
            py-3
            rounded-xl
            font-semibold
            text-white
            transition-all
            duration-300
            disabled:opacity-70
            disabled:cursor-not-allowed
          "
        >
          {loader ? "Starting Server..." : "Login"}
        </button>

        {loader && (
          <div className="mt-4 text-center">
            <p className="text-yellow-400 text-sm font-medium">
              Server is waking up...
            </p>

            <p className="text-slate-400 text-xs mt-1">
              First login may take 10-30 seconds on the free hosting plan.
            </p>
          </div>
        )}

        <p className="text-center text-slate-400 mt-6">
          Don't have an account?
          <Link
            to="/register"
            className="text-blue-400 ml-2 hover:text-blue-300"
          >
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;