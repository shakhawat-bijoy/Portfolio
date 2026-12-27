"use client";

import React from "react";
import { FaLocationArrow } from "react-icons/fa6";
import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import type { PortfolioContent } from "@/data";

const SPOTLIGHT_CONFIGS = [
  {
    className: "-top-40 -left-10 md:-left-32 md:-top-20 h-screen",
    fill: "#FFD9A0",
  },
  {
    className: "h-[80vh] w-[50vw] top-10 left-full",
    fill: "#FF7A1A",
  },
  {
    className: "left-80 top-28 h-[80vh] w-[50vw]",
    fill: "#C81E1E",
  },
];

/** Only allow https or site-relative resume URLs. */
const safeResumeUrl = (url: string): string | null => {
  const trimmed = url?.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  try {
    return new URL(trimmed).protocol === "https:" ? trimmed : null;
  } catch {
    return null;
  }
};

const linkFocusClassName =
  "rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-black-100";

const Hero = ({ hero }: { hero: PortfolioContent["hero"] }) => {
  const resumeUrl = safeResumeUrl(hero.resumeUrl);
  const isExternalResume = resumeUrl?.startsWith("https://") ?? false;

  return (
    <div className="md:pb-20 pb-0 md:pt-36 pt-28" id="home">
      {/** UI: Spotlights */}
      <div aria-hidden="true">
        {SPOTLIGHT_CONFIGS.map((config) => (
          <Spotlight
            key={config.className}
            className={config.className}
            fill={config.fill}
          />
        ))}
      </div>

      {/** UI: grid */}
      <div
        aria-hidden="true"
        className="h-screen w-full dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2] absolute top-0 left-0 flex items-center justify-center"
      >
        {/* Radial gradient for the container to give a faded look */}
        <div className="absolute pointer-events-none inset-0 flex items-center justify-center [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      </div>

      <div className="flex justify-center relative my-20 z-10">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
          <p className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-80">
            {hero.eyebrow}
          </p>

          <TextGenerateEffect
            heading
            words={hero.title}
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
          />

          <p className="text-center md:tracking-wider mb-4 text-sm md:text-lg lg:text-2xl">
            {hero.subtitle}
          </p>

          <div className="flex justify-between items-center gap-5">
            <a href="#about" className={linkFocusClassName}>
              <MagicButton
                asSpan
                title="Show my work"
                icon={<FaLocationArrow aria-hidden="true" />}
                position="right"
              />
            </a>

            {resumeUrl && (
              <a
                href={resumeUrl}
                download={isExternalResume ? undefined : "Shakhawat-Bijoy.pdf"}
                target={isExternalResume ? "_blank" : undefined}
                rel={isExternalResume ? "noopener noreferrer" : undefined}
                className={linkFocusClassName}
              >
                <MagicButton
                  asSpan
                  title="Hire Me"
                  icon={<FaLocationArrow aria-hidden="true" />}
                  position="right"
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
