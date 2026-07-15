import React from "react";

const Pagination = ({ index, loading, onPrev, onNext }) => {
  return (
    <div className="flex justify-center items-center gap-6 py-6">

      <button
        disabled={index === 1 || loading}
        className={`px-5 py-2 rounded-lg font-semibold transition-all
        ${
          index === 1 || loading
            ? "bg-gray-500 cursor-not-allowed"
            : "bg-amber-400 hover:bg-amber-500 active:scale-95 text-black"
        }`}
        onClick={onPrev}
      >
        ← Prev
      </button>

      <h2 className="text-lg font-semibold">
        Page <span className="text-amber-400">{index}</span>
      </h2>

      <button
        disabled={loading}
        className={`px-5 py-2 rounded-lg font-semibold transition-all
        ${
          loading
            ? "bg-gray-500 cursor-not-allowed"
            : "bg-amber-400 hover:bg-amber-500 active:scale-95 text-black"
        }`}
        onClick={onNext}
      >
        Next →
      </button>

    </div>
  );
};

export default Pagination;