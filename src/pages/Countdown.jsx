// src/pages/Countdown.jsx
import React, { useEffect, useState } from "react";

const Countdown = () => {
  const [seconds, setSeconds] = useState(5); // countdown start time

  useEffect(() => {
    if (seconds > 0) {
      const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      // when timer finishes, redirect user
      window.location.href =
        "https://freeplotings.com.ng/form?user=253030&ref=22070";
    }
  }, [seconds]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-800">
      <div className="bg-white p-6 rounded-xl shadow-md text-center">
        <p className="text-gray-700 mb-2 font-medium">please wait...</p>
        <div className="text-blue-600 text-lg font-semibold flex justify-center items-center gap-1">
          wait <span className="text-4xl text-slate-500">{seconds}</span> sec
        </div>
      </div>
    </div>
  );
};

export default Countdown;
