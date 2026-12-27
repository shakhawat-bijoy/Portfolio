import {
  companies,
  gridItems,
  navItems,
  projects,
  socialMedia,
  testimonials,
  workExperience,
} from "@/data";

export type PortfolioContent = {
  navItems: typeof navItems;
  gridItems: typeof gridItems;
  projects: typeof projects;
  testimonials: typeof testimonials;
  companies: typeof companies;
  workExperience: typeof workExperience;
  socialMedia: typeof socialMedia;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    resumeUrl: string;
  };
  footer: {
    heading: string;
    description: string;
    email: string;
  };
};
export const defaultContent: PortfolioContent = {
  navItems,
  gridItems,
  projects,
  testimonials,
  companies,
  workExperience,
  socialMedia,
  hero: {
    eyebrow: "Dynamic Web Magic with React.js",
    title: "Transforming Concepts into Seamless User Experiences",
    subtitle: "Hi! I'm Shakhawat Bijoy, a React.JS FrontEnd Developer.",
    resumeUrl: "/shakhawat-bijoy.pdf",
  },
  footer: {
    heading: "Ready to take your digital presence to the next level?",
    description:
      "Reach out to me today and let's discuss how I can help you achieve your goals.",
    email: "shakhawatbijoy1@gmail.com",
  },
};
