"use client";

import React from "react";
import type { PortfolioContent } from "@/data";
import { Button } from "./ui/MovingBorders";

const gradientStyle: React.CSSProperties = {
  backgroundColor: "rgba(24,7,6,0.62)",
  backgroundImage:
    "linear-gradient(90deg, rgba(91,29,14,0.5) 0%, rgba(31,10,7,0.62) 100%)",
  borderRadius: "calc(1.75rem * 0.96)",
};

const Experience = ({
  workExperience,
}: {
  workExperience: PortfolioContent["workExperience"];
}) => {
  return (
    <section className="w-full md:py-20 py-10">
      <h2 className="heading">
        My <span className="text-purple">work experience</span>
      </h2>

      <div className="w-full mt-12 grid lg:grid-cols-1 grid-cols-1 gap-10">
        {workExperience.map((card, index) => (
          <Button
            key={card.id}
            as="div"
            // Deterministic duration (was random in render, which
            // changed on every re-render).
            duration={10000 + index * 2500}
            borderRadius="1.75rem"
            style={gradientStyle}
            className="flex-1 text-black dark:text-white border-orange-900/30 dark:border-orange-900/40 pointer-events-none"
          >
            <div className="flex lg:flex-row flex-col lg:items-center p-3 py-6 md:p-5 lg:p-10 gap-2">
              {card.thumbnail?.trim() && (
                // eslint-disable-next-line @next/next/no-img-element -- thumbnail hosts vary; explicit dimensions + lazy loading avoid layout shift
                <img
                  src={card.thumbnail}
                  alt=""
                  width={128}
                  height={128}
                  className="lg:w-32 md:w-20 w-16"
                  loading="lazy"
                  decoding="async"
                />
              )}
              <div className="lg:ms-5">
                <h3 className="text-start text-xl md:text-2xl font-bold">
                  {card.title}
                </h3>
                <p className="text-start text-white-100 mt-3 font-semibold">
                  {card.desc}
                </p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </section>
  );
};

export default Experience;
