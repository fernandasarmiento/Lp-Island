/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = "",
  onClick,
  hoverable = false,
}) => {
  return (
    <div
      onClick={onClick}
      className={`rounded-[32px] p-5 bg-white shadow-sm border-b-4 border-gray-100 transition-all ${
        hoverable && onClick
          ? "cursor-pointer hover:translate-y-[1px] hover:border-b-2 active:translate-y-[3px] active:border-b-0"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
};
