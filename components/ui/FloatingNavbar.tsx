"use client";
import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: JSX.Element;
  }[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();

  // set true for the initial state so that nav bar is visible in the hero section
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    // Check if current is not undefined and is a number
    if (typeof current === "number") {
      let direction = current! - scrollYProgress.getPrevious()!;

      if (scrollYProgress.get() < 0.05) {
        // also set true for the initial state
        setVisible(true);
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.nav
        aria-label="Primary"
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
          // Keep hidden nav links out of the tab order / a11y tree.
          visibility: visible ? "visible" : "hidden",
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          // change rounded-full to rounded-lg
          // remove dark:border-white/[0.2] dark:bg-black bg-white border-transparent
          // change  pr-2 pl-8 py-2 to px-10 py-5
          "glass-surface glass-surface-hover flex max-w-fit md:min-w-[70vw] lg:min-w-fit fixed z-[5000] top-10 inset-x-0 mx-auto px-10 py-5 rounded-lg items-center justify-center space-x-4",
          className
        )}
        style={{ borderRadius: "12px" }}
      >
        {navItems
          .filter(
            (navItem) =>
              navItem.link.startsWith("#") ||
              navItem.link.startsWith("/") ||
              navItem.link.startsWith("https://")
          )
          .map((navItem) => {
            const isExternal = navItem.link.startsWith("https://");
            return (
              <Link
                key={`${navItem.name}-${navItem.link}`}
                href={navItem.link}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className={cn(
                  "relative text-white/85 items-center flex space-x-1 hover:text-orange-200 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple"
                )}
              >
                <span className="block sm:hidden" aria-hidden="true">
                  {navItem.icon}
                </span>
                <span className="text-sm !cursor-pointer">{navItem.name}</span>
              </Link>
            );
          })}
      </motion.nav>
    </AnimatePresence>
  );
};