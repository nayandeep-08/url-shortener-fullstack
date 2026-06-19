import React, { useState } from "react";
import { useStoreContext } from "../../contextApi/ContextApi";
import { useForm } from "react-hook-form";
import TextField from "../TextField";
import { Tooltip } from "@mui/material";
import { RxCross2 } from "react-icons/rx";
import api from "../../api/api";
import toast from "react-hot-toast";

const CreateNewShorten = ({ setOpen, refetch }) => {
  const { token } = useStoreContext();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      originalUrl: "",
    },
    mode: "onTouched",
  });

  const createShortUrlHandler = async (data) => {
    setLoading(true);

    try {
      const { data: res } = await api.post(
        "/api/urls/shorten",
        data,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer " + token,
          },
        }
      );

      const shortenUrl =
        import.meta.env.VITE_REACT_FRONT_END_URL +
        "/s/" +
        res.shortUrl;

      navigator.clipboard.writeText(shortenUrl);

      toast.success("Short URL copied to clipboard");

      reset();
      setOpen(false);

      if (refetch) {
        refetch();
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to create short URL");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center">

      <form
        onSubmit={handleSubmit(createShortUrlHandler)}
        className="
        relative
        sm:w-[550px]
        w-[95%]
        bg-[#0f172a]
        border
        border-white/10
        backdrop-blur-2xl
        rounded-3xl
        p-8
        shadow-2xl
        shadow-blue-900/20
      "
      >
        {/* Close Button */}
        <Tooltip title="Close">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="
            absolute
            top-4
            right-4
            text-slate-400
            hover:text-white
            transition
          "
          >
            <RxCross2 size={28} />
          </button>
        </Tooltip>

        {/* Heading */}
        <div className="text-center mb-8">

          <div
            className="
            w-16
            h-16
            mx-auto
            rounded-2xl
            bg-gradient-to-r
            from-blue-600
            to-purple-600
            flex
            items-center
            justify-center
            text-2xl
            font-bold
            text-white
            mb-4
          "
          >
            🔗
          </div>

          <h2 className="text-3xl font-bold text-white">
            Create Short URL
          </h2>

          <p className="text-slate-400 mt-2">
            Paste your long URL and generate a shareable short link
          </p>

        </div>

        {/* Input */}
        <div className="mb-6">
          <TextField
            label="Enter URL"
            required
            id="originalUrl"
            placeholder="https://example.com"
            type="url"
            message="URL is required"
            register={register}
            errors={errors}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="
          w-full
          py-3
          rounded-xl
          font-semibold
          text-white
          bg-gradient-to-r
          from-blue-600
          to-purple-600
          hover:scale-[1.02]
          transition-all
          duration-300
          disabled:opacity-50
          disabled:cursor-not-allowed
        "
        >
          {loading ? "Creating..." : "Create Short URL"}
        </button>

      </form>
    </div>
  );
};

export default CreateNewShorten;