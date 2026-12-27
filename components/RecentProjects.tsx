"use client";

import { FaLocationArrow } from "react-icons/fa6";
import type { PortfolioContent } from "@/data";
import { CardContainer, CardBody, CardItem } from "./ui/3d-card";
import Link from "next/link";

/** Only render links with a safe scheme; empty placeholders render nothing. */
const isSafeLink = (url?: string): url is string => {
  const trimmed = url?.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    return new URL(trimmed).protocol === "https:";
  } catch {
    return false;
  }
};

const RecentProjects = ({
  projects,
}: {
  projects: PortfolioContent["projects"];
}) => {
  return (
    <section className="md:py-20 py-16" id="projects">
      <h2 className="heading">
        A small selection of <span className="text-purple">recent projects</span>
      </h2>
      <div className="flex flex-wrap items-center justify-center p-4 gap-16 mt-5">
        {projects.map((item) => (
          <div
            className="lg:min-h-[32.5rem] h-[25rem] flex items-center justify-center sm:w-96 w-[80vw]"
            key={item.id}
          >
            <CardContainer containerClassName="card-3d-container">
              <CardBody className="relative px-3 md:px-0">
                <div
                  aria-hidden="true"
                  className="glass-surface pointer-events-none absolute inset-x-0 bottom-0 top-[17rem] z-0 rounded-2xl"
                />
                {/* Project screenshot */}
                <CardItem translateZ={-50}>
                  <div className="relative w-full h-72 overflow-hidden rounded-2xl border border-orange-200/20 px-3 md:px-0 shadow-[0_12px_32px_rgba(8,3,3,0.35)]">
                    {item.img?.trim() && (
                      // eslint-disable-next-line @next/next/no-img-element -- source hosts vary; lazy loading; natural sizing matches the original design
                      <img
                        src={item.img}
                        alt={`${item.title} screenshot`}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>
                </CardItem>

                {/* Project title */}
                <CardItem translateZ={100}>
                  <h3 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1 md:mt-5 mt-2 px-3 md:px-0">
                    {item.title}
                  </h3>
                </CardItem>

                {/* Project description */}
                <CardItem translateZ={80}>
                  <p
                    className="lg:text-xl lg:font-normal font-light text-sm line-clamp-2 mt-1 md:mt-2 px-3 md:px-0"
                    style={{
                      color: "#F4D6BF",
                      margin: "1vh 0",
                    }}
                  >
                    {item.des}
                  </p>
                </CardItem>

                {/* Source code and live site links (omitted when empty) */}
                <CardItem translateZ={70}>
                  <div className="flex items-center justify-between mt-7 mb-3 gap-10 px-3 md:px-0">
                    {isSafeLink(item.github) && (
                      <div className="flex justify-center items-center cursor-pointer">
                        <Link
                          href={item.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.title} source code on GitHub (opens in a new tab)`}
                          className="flex lg:text-xl md:text-xs text-sm text-purple items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple"
                        >
                          GitHub
                          <FaLocationArrow
                            aria-hidden="true"
                            className="ms-3"
                            color="#FFA94D"
                          />
                        </Link>
                      </div>
                    )}

                    {isSafeLink(item.link) && (
                      <div className="flex justify-center items-center cursor-pointer">
                        <Link
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.title} live site (opens in a new tab)`}
                          className="flex lg:text-xl md:text-xs text-sm text-purple items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple"
                        >
                          Live Site
                          <FaLocationArrow
                            aria-hidden="true"
                            className="ms-3"
                            color="#FFA94D"
                          />
                        </Link>
                      </div>
                    )}
                  </div>
                </CardItem>
              </CardBody>
            </CardContainer>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentProjects;
