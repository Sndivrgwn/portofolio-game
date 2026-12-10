import type { Metadata } from "next";
import {
  Press_Start_2P,
  Silkscreen,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import { getSiteConfig } from "@/lib/data";
import { RetroProvider } from "@/components/retro-provider";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
});

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-silkscreen",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: {
    default: "PIXEL FORGE // Indie Game Dev Portfolio",
    template: "%s | PIXEL FORGE",
  },
  description:
    "Personal pixel-art game developer portfolio, playable prototypes, and quest log.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const siteConfig = await getSiteConfig();

  return (
    <html
      lang="id"
      className={`${pressStart.variable} ${silkscreen.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#121520] text-[#F4F4F6] antialiased selection:bg-[#FFB800] selection:text-[#121520]">
        <RetroProvider
          bgmUrl={siteConfig.bgmUrl}
          sfxHoverUrl={siteConfig.sfxHoverUrl}
          sfxClickUrl={siteConfig.sfxClickUrl}
          bgmDefaultOn={siteConfig.bgmDefaultOn}
          sfxDefaultOn={siteConfig.sfxDefaultOn}
          crtDefaultOn={siteConfig.crtDefaultOn}
        >
          {children}
        </RetroProvider>
      </body>
    </html>
  );
}
