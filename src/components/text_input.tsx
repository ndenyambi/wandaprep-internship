import { TextInputProps } from "@/types";
import React from "react";

const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      label,
      name,
      placeholder,
      type = "text",
      error,
      className,
      id,
      ...inputProps
    },
    ref
  ) => {
    const inputId = id ?? name;
    const errorId = error ? `${inputId}-error` : undefined;

    return (
      <div>
        <label htmlFor={inputId} className="block mb-1 text-black">
          {label}
        </label>

        <input
          ref={ref}
          id={inputId}
          name={name}
          type={type}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={errorId}
          className={[
            "w-full border text-black outline-none py-3 px-5",
            error ? "border-red-500" : "border-black",
            className ?? "",
          ].join(" ")}
          {...inputProps}
        />

        {error && (
          <p id={errorId} className="mt-1 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  }
);

TextInput.displayName = "TextInput";
export default TextInput;
