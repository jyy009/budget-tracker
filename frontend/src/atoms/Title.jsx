import React from "react";

export const Title = ({ text, className }) => {
  return (
    <h1 className={`font-[poppins] text-4xl font-bold text-green-900 text-center ${className}`}>
      {text}
    </h1>
  );
};
