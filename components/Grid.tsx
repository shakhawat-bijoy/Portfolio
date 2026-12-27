"use client";

import React from "react";
import type { PortfolioContent } from "@/data";
import { BentoGrid, BentoGridItem } from "./ui/BentoGrid";

const Grid = ({ items }: { items: PortfolioContent["gridItems"] }) => {
  return (
    <section id="about" aria-label="About">
      <h2 className="sr-only">About me</h2>
      <BentoGrid className="w-full md:py-20 py-8">
        {items.map((item) => (
          <BentoGridItem
            key={item.id}
            id={item.id}
            title={item.title}
            description={item.description}
            className={item.className}
            img={item.img}
            imgClassName={item.imgClassName}
            titleClassName={item.titleClassName}
            spareImg={item.spareImg}
          />
        ))}
      </BentoGrid>
    </section>
  );
};

export default Grid;
