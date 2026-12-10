"use client";

import { useState } from "react";
import { GameCoverFallback } from "@/components/pixel-art-sprites";

export function GameMediaViewer({
  title,
  coverUrl,
  galleryUrls,
}: {
  title: string;
  coverUrl: string;
  galleryUrls: string[];
}) {
  const mediaList = [coverUrl, ...(galleryUrls ?? [])].filter(Boolean);
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (mediaList.length === 0) {
    return (
      <div className="pixel-box aspect-video w-full overflow-hidden">
        <GameCoverFallback title={title} />
      </div>
    );
  }

  const activeUrl = mediaList[selectedIdx] ?? mediaList[0];

  return (
    <div className="space-y-3">
      <div className="pixel-box aspect-video w-full overflow-hidden bg-[#0D1019]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={activeUrl}
          alt={`${title} screenshot ${selectedIdx + 1}`}
          className="h-full w-full object-contain pixelated"
        />
      </div>

      {mediaList.length > 1 && (
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
          {mediaList.map((url, idx) => (
            <button
              key={`${url}-${idx}`}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`aspect-video overflow-hidden border-2 bg-[#0D1019] transition-colors ${
                idx === selectedIdx
                  ? "border-[#FFB800]"
                  : "border-[#36415E] opacity-70 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={`Thumbnail ${idx + 1}`}
                className="h-full w-full object-cover pixelated"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
