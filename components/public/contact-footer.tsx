"use client";

import { Mail, Code2, Briefcase, ExternalLink } from "lucide-react";
import type { SiteConfig } from "@/db/schema";
import { useRetro } from "@/components/retro-provider";
import {
  PixelCampfire,
  PixelChest,
  PixelCorners,
  PixelGroundStrip,
  PixelSlime,
  PixelStageTag,
} from "@/components/pixel-ornaments";

export function ContactFooter({ siteConfig }: { siteConfig: SiteConfig }) {
  const { playHover, playClick } = useRetro();

  const socials = [
    {
      label: "ITCH.IO",
      href: siteConfig.itchUrl,
      icon: ExternalLink,
    },
    {
      label: "GITHUB",
      href: siteConfig.githubUrl,
      icon: Code2,
    },
    {
      label: "LINKEDIN",
      href: siteConfig.linkedinUrl,
      icon: Briefcase,
    },
    {
      label: "X / TWITTER",
      href: siteConfig.twitterUrl,
      icon: ExternalLink,
    },
  ].filter((s) => Boolean(s.href));

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t-4 border-[#36415E] bg-biome-campfire-night pt-14"
    >
      {/* Night Sky Twinkling Stars */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] top-[12%] h-1.5 w-1.5 bg-[#FFB800] animate-pixel-twinkle"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[45%] top-[8%] h-1.5 w-1.5 bg-[#2CE8A2] animate-pixel-twinkle-delayed"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-[15%] h-1.5 w-1.5 bg-[#F4F4F6] opacity-70 animate-pixel-twinkle"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-10">
        <div className="relative pixel-box-mint p-6 sm:p-8">
          <PixelCorners color="#FFB800" />

          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <PixelStageTag
                  stage="FINAL STAGE"
                  biome="SAVE POINT & CONTACT"
                  color="#2CE8A2"
                />
                <span className="border border-[#2CE8A2]/50 bg-[#2CE8A2]/10 px-2 py-0.5 font-pixel text-[9px] text-[#2CE8A2]">
                  PROGRESS SAVED ✓
                </span>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <div className="shrink-0 border-4 border-[#36415E] bg-[#121520] p-2">
                  <PixelCampfire className="h-12 w-12" />
                </div>
                <div>
                  <h2 className="font-pixel text-base text-[#F4F4F6] sm:text-xl">
                    LET&apos;S BUILD SOMETHING FUN
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#98A2BD]">
                    Tertarik berkolaborasi di game jam, proyek indie, atau
                    sekadar ngobrol soal desain mekanik game? Istirahat sejenak
                    di campfire &amp; kirim sinyal lewat kanal di samping!
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start gap-4 md:col-span-5 md:items-end">
              {/* Cute Campfire Companions */}
              <div className="flex items-end gap-3">
                <PixelSlime color="#FFB800" className="h-7 w-9" />
                <PixelChest className="h-8 w-10" />
              </div>

              <div className="flex flex-wrap gap-3 md:justify-end">
                {siteConfig.contactEmail && (
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    onMouseEnter={playHover}
                    onClick={playClick}
                    className="pixel-btn pixel-btn-primary px-4 py-2.5 font-pixel text-[10px]"
                  >
                    <Mail className="h-4 w-4" />
                    SEND EMAIL
                  </a>
                )}

                {socials.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={playHover}
                      onClick={playClick}
                      className="pixel-btn px-3.5 py-2.5 font-pixel-alt text-xs"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 font-mono text-xs text-[#6E7A99] sm:flex-row">
          <p>{siteConfig.siteTitle}</p>
          <span>BUILT WITH NEXT.JS + NEON</span>
        </div>
      </div>

      {/* 2D Pixel Ground Floor at the very bottom of the world */}
      <PixelGroundStrip />
    </footer>
  );
}
