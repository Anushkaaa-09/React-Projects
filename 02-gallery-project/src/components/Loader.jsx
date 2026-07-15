import React from "react";

const Loader = () => {
  return (
    <>
      {Array.from({ length: 10 }).map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="h-44 w-44 sm:w-48 md:w-52 rounded-xl bg-gray-700"></div>

          <div className="mt-3 h-5 w-32 rounded bg-gray-700 mx-auto"></div>
        </div>
      ))}
    </>
  );
};

export default Loader;