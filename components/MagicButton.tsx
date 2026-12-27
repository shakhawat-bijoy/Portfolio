"use client";

import React, { memo } from "react";

interface MagicButtonProps {
  title: string;
  icon: React.ReactNode;
  position: "left" | "right";
  handleClick?: () => void;
  otherClasses?: string;
  /**
   * Render as a non-interactive span when the button styling is used inside
   * a link, so interactive elements are never nested (<a><button> is invalid
   * and breaks assistive technology / keyboard handling).
   */
  asSpan?: boolean;
}

const MagicButton = memo<MagicButtonProps>(
  ({ title, icon, position, handleClick, otherClasses = "", asSpan = false }) => {
    const content = (
      <>
        <span
          aria-hidden="true"
          className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#FFD18A_0%,#C23A15_50%,#FFD18A_100%)]"
        />
        <span
          className={`glass-surface glass-surface-hover inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg px-7 text-sm font-medium text-white gap-2 ${otherClasses}`}
        >
          {position === "left" && icon}
          {title}
          {position === "right" && icon}
        </span>
      </>
    );

    const className =
      "relative inline-flex h-12 w-full md:w-60 md:mt-10 overflow-hidden rounded-lg p-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-black-100";

    if (asSpan) {
      return <span className={className}>{content}</span>;
    }

    return (
      <button className={className} onClick={handleClick} type="button">
        {content}
      </button>
    );
  }
);

MagicButton.displayName = "MagicButton";

export default MagicButton;
