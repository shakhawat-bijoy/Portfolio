"use client";
import { useEffect } from "react";
import { motion, stagger, useAnimate, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export const TextGenerateEffect = ({
  words,
  className,
  heading = false,
}: {
  words: string;
  className?: string;
  /** Render as the page's single <h1> (used for the hero title). */
  heading?: boolean;
}) => {
  const [scope, animate] = useAnimate();
  const shouldReduceMotion = useReducedMotion();
  const wordsArray = words.split(" ").filter(Boolean);

  useEffect(() => {
    const revealAll = () => {
      scope.current
        ?.querySelectorAll("span")
        .forEach((span: HTMLElement) => {
          span.style.opacity = "1";
        });
    };

    // Reduced motion (or no animation support): show the words immediately
    // instead of leaving them at opacity-0.
    if (shouldReduceMotion) {
      revealAll();
      return;
    }

    let controls: ReturnType<typeof animate> | undefined;
    try {
      controls = animate(
        "span",
        { opacity: 1 },
        { duration: 2, delay: stagger(0.2) }
      );
    } catch {
      revealAll();
      return;
    }

    // Safety net: if the animation is interrupted or fails part-way, the
    // title must never stay invisible.
    const fallback = window.setTimeout(
      revealAll,
      wordsArray.length * 200 + 2100
    );

    return () => {
      window.clearTimeout(fallback);
      controls?.stop();
    };
    // Re-run when the words themselves change (previously this depended on
    // scope.current, so a new title could stay at opacity-0 forever).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words, shouldReduceMotion]);

  const renderWords = () => (
    <motion.span ref={scope} aria-hidden={heading || undefined} className="block">
      {wordsArray.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          // Words after the fourth are highlighted in purple.
          className={`${idx > 3 ? "text-purple" : "dark:text-white text-black"}${
            shouldReduceMotion ? "" : " opacity-0"
          }`}
        >
          {word}{" "}
        </motion.span>
      ))}
    </motion.span>
  );

  const inner = (
    <span className="block my-4">
      <span className="block dark:text-white text-black leading-snug tracking-wide">
        {renderWords()}
      </span>
    </span>
  );

  if (heading) {
    return (
      <h1 aria-label={words} className={cn("font-bold", className)}>
        {inner}
      </h1>
    );
  }

  return <div className={cn("font-bold", className)}>{inner}</div>;
};
