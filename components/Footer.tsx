"use client";

import React from "react";
import { FaLocationArrow } from "react-icons/fa6";
import type { PortfolioContent } from "@/data";
import MagicButton from "./MagicButton";
import AboutMe from "@/components/ui/AboutMe";
import Certificate from "@/components/ui/Certificate";
import Link from "next/link";
import Image from "next/image";

const SOCIAL_NAMES: Record<string, string> = {
  git: "GitHub",
  github: "GitHub",
  link: "LinkedIn",
  linkedin: "LinkedIn",
  facebook: "Facebook",
  whatsapp: "WhatsApp",
  phone: "Phone",
  twit: "Twitter",
  twitter: "Twitter",
};

const socialName = (img: string, link: string): string => {
  const file = img.split("/").pop()?.replace(/\.[a-z]+$/i, "").toLowerCase();
  if (file && SOCIAL_NAMES[file]) return SOCIAL_NAMES[file];
  try {
    return new URL(link).hostname.replace(/^www\./, "");
  } catch {
    return "Social link";
  }
};

/** Only render links with a safe scheme (https, mailto, tel, relative). */
const isSafeLink = (url?: string): url is string => {
  const trimmed = url?.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  if (/^(mailto|tel):/i.test(trimmed)) return true;
  try {
    return new URL(trimmed).protocol === "https:";
  } catch {
    return false;
  }
};

const Footer = ({
  socialMedia,
  footer,
}: {
  socialMedia: PortfolioContent["socialMedia"];
  footer: PortfolioContent["footer"];
}) => {
  const email = footer.email?.trim();
  const emailHref =
    email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? `mailto:${email}`
      : null;

  return (
    <footer className="w-full md:pt-20 pb-10 relative" id="contact">
      {/* background grid (decorative) */}
      <div
        aria-hidden="true"
        className="absolute left-0 bottom-0 w-full h-full overflow-hidden pointer-events-none"
      >
        <Image
          src="/footer-grid.svg"
          alt=""
          className="w-full h-auto opacity-50"
          fill
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      <div className="flex flex-col items-center relative z-10">
        <h2 className="heading lg:max-w-[45vw]">{footer.heading}</h2>
        <p className="text-white-200 md:mt-10 my-5 text-center">
          {footer.description}
        </p>
        {emailHref && (
          <a
            href={emailHref}
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-black-100"
          >
            <MagicButton
              asSpan
              title="Let's get in touch"
              icon={<FaLocationArrow aria-hidden="true" />}
              position="right"
            />
          </a>
        )}
      </div>

      <div className="flex items-center justify-center md:gap-10 gap-4">
        <AboutMe />
        <Certificate />
      </div>

      <div className="flex mt-16 md:flex-row flex-col justify-between items-center relative z-10">
        <p className="md:text-base text-sm md:font-normal font-light">
          {`Copyright © ${new Date().getFullYear()} `}
          <Link
            href="https://shakhawat-bijoy.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple"
          >
            Shakhawat Bijoy
          </Link>
        </p>

        <div className="flex items-center md:gap-3 gap-6 mt-5 md:mt-0">
          {socialMedia
            .filter((info) => isSafeLink(info.link))
            .map((info) => {
              const name = socialName(info.img, info.link);
              const isExternal = info.link.startsWith("https://");
              return (
                <a
                  key={info.id}
                  href={info.link}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={
                    isExternal ? `${name} (opens in a new tab)` : name
                  }
                  className="glass-surface glass-surface-hover w-10 h-10 cursor-pointer flex justify-center items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple"
                >
                  <Image src={info.img} alt="" width={20} height={20} />
                </a>
              );
            })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
