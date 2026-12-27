import type { Metadata } from "next";
import { Inter } from "next/font/google";

// Next.js processes global CSS imports; TypeScript may not resolve this side-effect import.
// @ts-expect-error CSS imports are handled by Next.js at runtime.
import "./globals.css";
import { ThemeProvider } from "./provider";
import dynamic from "next/dynamic";

// 3D wallpaper scene: client-only, fixed behind the original layout.
const WallpaperScene = dynamic(
  () => import("@/components/three/WallpaperScene"),
  { ssr: false },
);

const inter = Inter({ subsets: ["latin"] });

const title = "Shakhawat Bijoy | React.js Front-End Developer";
const description =
  "Portfolio of Shakhawat Bijoy, a React.js front-end developer building seamless, animated user experiences with Next.js, TypeScript and Three.js.";
const socialPreviewImage =
  "https://imagizer.imageshack.com/v2/1200x630q90/924/1Vv8Lw.jpg";
const socialIconImage =
  "https://imagizer.imageshack.com/a/img924/6020/1Vv8Lw.jpg";

export const metadata: Metadata = {
  metadataBase: new URL("https://shakhawat-bijoy.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: socialIconImage, type: "image/jpeg" }],
    shortcut: socialIconImage,
    apple: socialIconImage,
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Shakhawat Bijoy Portfolio",
    title,
    description,
    images: [
      {
        url: socialPreviewImage,
        width: 1200,
        height: 630,
        alt: "Shakhawat Bijoy portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialPreviewImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-[#120404]`}>
        <WallpaperScene />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
