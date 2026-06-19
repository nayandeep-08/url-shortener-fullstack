import React, { useState } from "react";
import Graph from "./Graph";
import { FaLink } from "react-icons/fa";
import ShortenUrlList from "./ShortenUrlList";
import { useNavigate } from "react-router-dom";
import Loader from "../Loader";
import ShortenPopUp from "./ShortenPopUp";

import {
  useFetchMyShortUrls,
  useFetchTotalClicks,
} from "../../hooks/useQuery";

import { useStoreContext } from "../../contextApi/ContextApi";

const DashboardLayout = () => {
  const { token } = useStoreContext();
  const navigate = useNavigate();

  const [shortenPopUp, setShortenPopUp] = useState(false);

  function onError() {
    navigate("/error");
  }

  const {
    isLoading,
    data: myShortenUrls,
    refetch,
  } = useFetchMyShortUrls(token, onError);

  const {
    isLoading: loader,
    data: totalClicks,
  } = useFetchTotalClicks(token, onError);

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#030712] text-white px-4 sm:px-8 lg:px-14 py-10">
      {loader ? (
        <Loader />
      ) : (
        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <div className="mb-10">
            <h1 className="text-4xl font-bold">
              Dashboard
            </h1>

            <p className="text-slate-400 mt-2">
              Monitor your shortened links and analytics
            </p>
          </div>

          {/* Analytics Card */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl shadow-2xl">

            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">
                Analytics Overview
              </h2>

              <button
                onClick={() => setShortenPopUp(true)}
                className="bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-3 rounded-xl font-semibold hover:scale-105 transition-all duration-300"
              >
                Create Short URL
              </button>
            </div>

<div className="h-[320px] relative">
              {totalClicks?.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <h2 className="text-2xl font-bold text-white">
                    No Analytics Yet
                  </h2>

                  <p className="text-slate-400 mt-2 text-center max-w-md">
                    Share your shortened links and track clicks here.
                  </p>
                </div>
              )}

              <Graph graphData={totalClicks || []} />
            </div>
          </div>

          {/* URL List Section */}
          <div className="mt-10">

            <h2 className="text-2xl font-semibold mb-5">
              Your Shortened URLs
            </h2>

            {!isLoading && myShortenUrls?.length === 0 ? (
              <div className="flex justify-center">

                <div className="bg-white/5 border border-white/10 rounded-3xl px-8 py-8 backdrop-blur-xl flex items-center gap-3">

                  <FaLink className="text-blue-400 text-xl" />

                  <span className="text-slate-300">
                    You haven't created any short links yet
                  </span>

                </div>
              </div>
            ) : (
              <ShortenUrlList data={myShortenUrls || []} />
            )}
          </div>
        </div>
      )}

      <ShortenPopUp
        open={shortenPopUp}
        setOpen={setShortenPopUp}
        refetch={refetch}
      />
    </div>
  );
};

export default DashboardLayout;