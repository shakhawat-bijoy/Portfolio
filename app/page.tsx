import type { Metadata } from "next";
import dynamic from "next/dynamic";

import { portfolioContent } from "@/data";
import { FloatingNav } from "@/components/ui/FloatingNavbar";
import Hero from "@/components/Hero";
import Grid from "@/components/Grid";
import RecentProjects from "@/components/RecentProjects";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import { ApproachSkeleton } from "@/components/LoadingSkeleton";

// Code-split the heavy canvas section; it still server-renders (no ssr: false).
const Approach = dynamic(() => import("@/components/Approach"), {
  loading: () => <ApproachSkeleton />,
});

export const metadata: Metadata = {
  title: "Shakhawat Bijoy | React.js Front-End Developer",
  description:
    "Portfolio of Shakhawat Bijoy, a React.js front-end developer building seamless, animated user experiences with Next.js, TypeScript and Three.js.",
  alternates: { canonical: "/" },
};

export default function Home() {
  const content = portfolioContent;

  return (
    <main className="relative bg-transparent flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={content.navItems} />
        <Hero hero={content.hero} />
        <Grid items={content.gridItems} />
        <RecentProjects projects={content.projects} />
        <Experience workExperience={content.workExperience} />
        <Approach />
        <Footer socialMedia={content.socialMedia} footer={content.footer} />
      </div>
    </main>
  );
}
