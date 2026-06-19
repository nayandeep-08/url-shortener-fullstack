import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import CopyToClipboard from "react-copy-to-clipboard";
import { FaExternalLinkAlt, FaRegCalendarAlt } from "react-icons/fa";
import { IoCopy } from "react-icons/io5";
import { LiaCheckSolid } from "react-icons/lia";
import { MdAnalytics, MdOutlineAdsClick } from "react-icons/md";
import api from "../../api/api";
import { Link, useNavigate } from "react-router-dom";
import { useStoreContext } from "../../contextApi/ContextApi";
import { Hourglass } from "react-loader-spinner";
import Graph from "./Graph";

const ShortenItem = ({
  originalUrl,
  shortUrl,
  clickCount,
  createdDate,
}) => {
  const { token } = useStoreContext();
  const navigate = useNavigate();

  const [isCopied, setIsCopied] = useState(false);
  const [analyticToggle, setAnalyticToggle] = useState(false);
  const [loader, setLoader] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState("");
  const [analyticsData, setAnalyticsData] = useState([]);

  const subDomain = import.meta.env.VITE_REACT_FRONT_END_URL.replace(
    /^https?:\/\//,
    ""
  );

  const analyticsHandler = (shortUrl) => {
    if (!analyticToggle) {
      setSelectedUrl(shortUrl);
    }

    setAnalyticToggle(!analyticToggle);
  };

  const fetchMyShortUrl = async () => {
    setLoader(true);

    try {
      const { data } = await api.get(
        `/api/urls/analytics/${selectedUrl}?startDate=2020-01-01T00:00:00&endDate=2030-12-31T23:59:59`,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer " + token,
          },
        }
      );

      setAnalyticsData(data);
      setSelectedUrl("");
    } catch (error) {
      console.log(error);
      navigate("/error");
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    if (selectedUrl) {
      fetchMyShortUrl();
    }
  }, [selectedUrl]);

  return (
    <div
      className="
      bg-white/5
      border
      border-white/10
      backdrop-blur-xl
      rounded-3xl
      p-6
      hover:border-blue-500/30
      hover:shadow-2xl
      hover:shadow-blue-500/10
      transition-all
      duration-300
    "
    >
      {/* Main Card */}
      <div className="flex sm:flex-row flex-col justify-between gap-6">

        {/* Left Side */}
        <div className="flex-1 overflow-hidden">

          <div className="flex items-center gap-2 mb-3">

            <Link
              target="_blank"
              className="
              text-blue-400
              font-semibold
              text-lg
              hover:text-blue-300
              transition
            "
              to={
                import.meta.env.VITE_REACT_FRONT_END_URL +
                "/s/" +
                shortUrl
              }
            >
              {subDomain + "/s/" + shortUrl}
            </Link>

            <FaExternalLinkAlt className="text-blue-400 text-sm" />
          </div>

          <p className="text-slate-400 break-all text-sm sm:text-base">
            {originalUrl}
          </p>

          <div className="flex flex-wrap gap-6 mt-5">

            <div className="flex items-center gap-2 text-green-400 font-semibold">
              <MdOutlineAdsClick size={22} />
              <span>{clickCount}</span>
              <span>
                {clickCount <= 1 ? "Click" : "Clicks"}
              </span>
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <FaRegCalendarAlt />
              <span>
                {dayjs(createdDate).format("MMM DD, YYYY")}
              </span>
            </div>

          </div>
        </div>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-3">

          <CopyToClipboard
            text={
              import.meta.env.VITE_REACT_FRONT_END_URL +
              "/s/" +
              shortUrl
            }
            onCopy={() => {
              setIsCopied(true);

              setTimeout(() => {
                setIsCopied(false);
              }, 2000);
            }}
          >
            <button
              className="
              flex items-center gap-2
              bg-blue-600
              hover:bg-blue-500
              px-5 py-3
              rounded-xl
              text-white
              font-medium
              transition
            "
            >
              {isCopied ? "Copied" : "Copy"}

              {isCopied ? (
                <LiaCheckSolid />
              ) : (
                <IoCopy />
              )}
            </button>
          </CopyToClipboard>

          <button
            onClick={() => analyticsHandler(shortUrl)}
            className="
            flex items-center gap-2
            bg-purple-600
            hover:bg-purple-500
            px-5 py-3
            rounded-xl
            text-white
            font-medium
            transition
          "
          >
            Analytics
            <MdAnalytics />
          </button>

        </div>
      </div>

      {/* Analytics Section */}
      {analyticToggle && (
        <div
          className="
          mt-6
          border-t
          border-white/10
          pt-6
          min-h-[380px]
          relative
        "
        >
          {loader ? (
            <div className="flex justify-center items-center h-[350px]">
              <div className="flex flex-col items-center gap-3">
                <Hourglass
                  visible={true}
                  height="50"
                  width="50"
                  ariaLabel="loading"
                  colors={["#3b82f6", "#60a5fa"]}
                />

                <p className="text-slate-400">
                  Loading Analytics...
                </p>
              </div>
            </div>
          ) : (
            <>
              {analyticsData.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">

                  <h2 className="text-2xl font-bold text-white">
                    No Analytics Available
                  </h2>

                  <p className="text-slate-400 mt-2 text-center max-w-md">
                    Share your short URL and analytics will appear here.
                  </p>

                </div>
              )}

              <Graph graphData={analyticsData} />
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ShortenItem;