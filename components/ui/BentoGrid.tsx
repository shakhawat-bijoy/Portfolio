"use client";

import { useState, memo, useCallback } from "react";
import dynamic from "next/dynamic";
import { IoCopyOutline } from "react-icons/io5";

import { cn } from "@/lib/utils";

import { BackgroundGradientAnimation } from "./GradientBg";
import MagicButton from "../MagicButton";

// The 3D globe (three.js + globe data) is heavy and below the fold: load it
// on the client only, with a same-size placeholder while it arrives.
const GridGlobe = dynamic(() => import("./GridGlobe"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="flex items-center justify-center absolute -left-5 top-36 md:top-40 w-full h-full"
    >
      <div className="max-w-7xl mx-auto w-full h-96 px-4" />
    </div>
  ),
});

export const BentoGrid = memo(
  ({
    className,
    children,
  }: {
    className?: string;
    children?: React.ReactNode;
  }) => {
    return (
      <div
        className={cn(
          "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 gap-4 lg:gap-8 mx-auto",
          className
        )}
      >
        {children}
      </div>
    );
  }
);

BentoGrid.displayName = "BentoGrid";

const LEFT_LIST = ["ReactJS", "JavaScript", "Typescript"];
const RIGHT_LIST = ["NextJS", "Python", "Git"];

const TechStackList = memo(
  ({
    leftLists,
    rightLists,
  }: {
    leftLists: string[];
    rightLists: string[];
  }) => (
    <div className="flex gap-1 lg:gap-5 w-fit absolute -right-3 lg:-right-2">
      {/* tech stack lists */}
      <div className="flex flex-col gap-3 md:gap-3 lg:gap-8">
        {leftLists.map((item) => (
          <span
            key={item}
            className="glass-surface rounded-lg lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50
            lg:opacity-100 text-center"
          >
            {item}
          </span>
        ))}
        <span
          aria-hidden="true"
          className="glass-surface rounded-lg lg:py-4 lg:px-3 py-4 px-3 text-center"
        ></span>
      </div>
      <div className="flex flex-col gap-3 md:gap-3 lg:gap-8">
        <span
          aria-hidden="true"
          className="glass-surface rounded-lg lg:py-4 lg:px-3 py-4 px-3 text-center"
        ></span>
        {rightLists.map((item) => (
          <span
            key={item}
            className="glass-surface rounded-lg lg:py-4 lg:px-3 py-2 px-3 text-xs lg:text-base opacity-50
            lg:opacity-100 text-center"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
);

TechStackList.displayName = "TechStackList";

type LottieComponent = React.ComponentType<{
  options: {
    loop: boolean;
    autoplay: boolean;
    animationData: unknown;
    rendererSettings: { preserveAspectRatio: string };
  };
  height: number;
  width: number;
}>;

const CopyEmailButton = memo(() => {
  const [copied, setCopied] = useState(false);
  // react-lottie + the 614 KB confetti JSON are only needed after a copy,
  // so they are fetched on demand instead of shipping in the main bundle.
  const [confetti, setConfetti] = useState<{
    Lottie: LottieComponent;
    animationData: unknown;
  } | null>(null);

  const handleCopy = useCallback(async () => {
    const text = "shakhawatbijoy1@gmail.com";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(true);
    if (!confetti) {
      try {
        const [lottieModule, animationModule] = await Promise.all([
          import("react-lottie"),
          import("@/data/confetti.json"),
        ]);
        setConfetti({
          Lottie: lottieModule.default as LottieComponent,
          animationData: animationModule.default,
        });
      } catch {
        // Confetti is decorative; the copied state is already shown.
      }
    }
  }, [confetti]);

  return (
    <div className="mt-5 relative">
      <div
        aria-hidden="true"
        className={`absolute -bottom-5 right-0 ${copied ? "block" : "hidden"}`}
      >
        {copied && confetti && (
          <confetti.Lottie
            options={{
              loop: copied,
              autoplay: copied,
              animationData: confetti.animationData,
              rendererSettings: {
                preserveAspectRatio: "xMidYMid slice",
              },
            }}
            height={200}
            width={400}
          />
        )}
      </div>
      <MagicButton
        title={copied ? "Email is Copied!" : "Copy my email address"}
        icon={<IoCopyOutline aria-hidden="true" />}
        position="left"
        handleClick={handleCopy}
      />
      <span aria-live="polite" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </div>
  );
});

CopyEmailButton.displayName = "CopyEmailButton";

export const BentoGridItem = memo(
  ({
    className,
    id,
    title,
    description,
    img,
    imgClassName,
    titleClassName,
    spareImg,
  }: {
    className?: string;
    id: number;
    title?: string | React.ReactNode;
    description?: string | React.ReactNode;
    img?: string;
    imgClassName?: string;
    titleClassName?: string;
    spareImg?: string;
  }) => {
    return (
      <div
        className={cn(
          "glass-surface glass-surface-hover row-span-1 relative overflow-hidden rounded-3xl group/bento hover:shadow-xl transition duration-200 justify-between flex flex-col space-y-4",
          className
        )}
      >
        <div className={`${id === 6 ? "flex justify-center" : ""} h-full`}>
          <div className="w-full h-full absolute">
            {img?.trim() && (
              // Decorative card background; the card title/description
              // carry the meaning. Explicit dimensions + lazy loading
              // avoid layout shift.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={img}
                alt=""
                width={800}
                height={600}
                className={cn(imgClassName, "object-cover object-[center_65%]")}
                loading="lazy"
                decoding="async"
              />
            )}
          </div>
          <div
            className={`absolute right-0 -bottom-5 ${
              id === 5 ? "w-full opacity-80" : ""
            }`}
          >
            {spareImg?.trim() && (
              // eslint-disable-next-line @next/next/no-img-element -- decorative background image
              <img
                src={spareImg}
                alt=""
                width={800}
                height={600}
                className="object-cover object-center w-full h-full"
                loading="lazy"
                decoding="async"
              />
            )}
          </div>
          {id === 6 && (
            <BackgroundGradientAnimation>
              <div className="absolute z-50 inset-0 flex items-center justify-center text-white font-bold px-4 pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl"></div>
            </BackgroundGradientAnimation>
          )}

          <div
            className={cn(
              titleClassName,
              "group-hover/bento:translate-x-2 transition duration-200 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10"
            )}
          >
            <div className="font-sans font-extralight md:max-w-32 md:text-xs lg:text-base text-sm text-[#F4D6BF] z-10">
              {description}
            </div>
            <h3 className="font-sans text-lg lg:text-3xl max-w-96 font-bold z-10">
              {title}
            </h3>

            {/* for the github 3d globe */}
            {id === 2 && <GridGlobe />}

            {/* Tech stack list div */}
            {id === 3 && (
              <TechStackList leftLists={LEFT_LIST} rightLists={RIGHT_LIST} />
            )}

            {id === 6 && <CopyEmailButton />}
          </div>
        </div>
      </div>
    );
  }
);

BentoGridItem.displayName = "BentoGridItem";
