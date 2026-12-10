export function PixelAvatarFallback({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`pixelated ${className}`}
      aria-label="Pixel Developer Avatar"
    >
      {/* Background */}
      <rect width="16" height="16" fill="#1A1F2E" />
      {/* Hair / Cap */}
      <rect x="4" y="2" width="8" height="2" fill="#FFB800" />
      <rect x="3" y="4" width="10" height="1" fill="#E09F00" />
      {/* Face */}
      <rect x="4" y="5" width="8" height="5" fill="#FFD1A9" />
      {/* Eyes */}
      <rect x="5" y="6" width="2" height="2" fill="#121520" />
      <rect x="9" y="6" width="2" height="2" fill="#121520" />
      <rect x="5" y="6" width="1" height="1" fill="#2CE8A2" />
      <rect x="9" y="6" width="1" height="1" fill="#2CE8A2" />
      {/* Headphones */}
      <rect x="3" y="5" width="1" height="4" fill="#2CE8A2" />
      <rect x="12" y="5" width="1" height="4" fill="#2CE8A2" />
      {/* Hoodie / Torso */}
      <rect x="3" y="10" width="10" height="5" fill="#36415E" />
      <rect x="6" y="10" width="4" height="5" fill="#232A3D" />
      <rect x="7" y="12" width="2" height="2" fill="#FFB800" />
    </svg>
  );
}

export function GameCoverFallback({
  title,
  accent = "#FFB800",
}: {
  title: string;
  accent?: string;
}) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#101420] p-4 pixel-grid-bg">
      <svg
        viewBox="0 0 24 16"
        shapeRendering="crispEdges"
        className="h-16 w-24 pixelated mb-2 opacity-90"
        aria-hidden="true"
      >
        <rect x="2" y="3" width="20" height="10" fill="#232A3D" />
        <rect x="3" y="4" width="18" height="8" fill="#121520" />
        {/* D-Pad */}
        <rect x="6" y="6" width="2" height="4" fill="#98A2BD" />
        <rect x="5" y="7" width="4" height="2" fill="#98A2BD" />
        {/* Buttons */}
        <rect x="15" y="8" width="2" height="2" fill="#2CE8A2" />
        <rect x="18" y="6" width="2" height="2" fill={accent} />
      </svg>
      <span className="font-pixel text-[10px] text-center text-[#98A2BD] line-clamp-1 px-2">
        {title}
      </span>
    </div>
  );
}
