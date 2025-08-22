import type { ButtonProps } from "@/types";
import React from "react";

const Button = ({ text, className, isLoading = false }: ButtonProps) => {
  return (
    <button
      className={`bg-black block text-white w-full text-center outline-none py-3 tracking-wide cursor-pointer ${className}`}
      disabled={isLoading}
    >
      {!isLoading ? (
        text
      ) : (
        <div className="flex items-center justify-center gap-1">
          <svg
            className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            ></path>
          </svg>
          <div className="text-sm">Loading...</div>
        </div>
      )}
    </button>
  );
};

export default Button;
