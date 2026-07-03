/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "amber";
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  fullWidth = true,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyle =
    "font-bold text-xs py-3.5 px-6 rounded-3xl uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 focus:outline-none";

  let colorStyle = "";
  if (disabled) {
    colorStyle = "bg-gray-300 text-gray-500 shadow-none cursor-not-allowed pointer-events-none";
  } else {
    switch (variant) {
      case "primary":
        colorStyle =
          "bg-[#9CD582] text-white shadow-[0_5px_0_0_#72B056] hover:bg-[#8bc770] active:translate-y-[4px] active:shadow-[0_1px_0_0_#72B056]";
        break;
      case "secondary":
        colorStyle =
          "bg-white text-gray-700 border border-gray-100 shadow-[0_5px_0_0_#CBE4E8] hover:bg-gray-50 active:translate-y-[4px] active:shadow-[0_1px_0_0_#CBE4E8]";
        break;
      case "danger":
        colorStyle =
          "bg-rose-500 text-white shadow-[0_5px_0_0_#BF3F58] hover:bg-rose-600 active:translate-y-[4px] active:shadow-[0_1px_0_0_#BF3F58]";
        break;
      case "amber":
        colorStyle =
          "bg-amber-400 text-slate-800 shadow-[0_5px_0_0_#C89025] hover:bg-amber-500 active:translate-y-[4px] active:shadow-[0_1px_0_0_#C89025]";
        break;
    }
  }

  const widthStyle = fullWidth ? "w-full" : "w-auto";

  return (
    <button
      disabled={disabled}
      className={`${baseStyle} ${colorStyle} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
