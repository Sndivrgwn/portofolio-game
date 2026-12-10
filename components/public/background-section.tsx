import type { Experience, ExperienceKind } from "@/db/schema";
import {
  PixelBookIcon,
  PixelCoinIcon,
  PixelCorners,
  PixelExperienceBadge,
  PixelSignpost,
  PixelSlime,
  PixelStageTag,
} from "@/components/pixel-ornaments";

const KIND_META: Record<
  ExperienceKind,
  { label: string; badgeClass: string }
> = {
  WORK: {
    label: "EXPERIENCE",
    badgeClass: "border-[#FFB800] bg-[#FFB800]/10 text-[#FFB800]",
  },
  EDUCATION: {
    label: "EDUCATION",
    badgeClass: "border-[#60A5FA] bg-[#60A5FA]/10 text-[#60A5FA]",
  },
  ORGANIZATION: {
    label: "COMMUNITY / ORG",
    badgeClass: "border-[#2CE8A2] bg-[#2CE8A2]/10 text-[#2CE8A2]",
  },
};

export function BackgroundSection({
  experiences,
}: {
  experiences: Experience[];
}) {
  if (experiences.length === 0) return null;

  return (
    <section id="background" className="relative bg-biome-overworld py-16">
      <div className="mx-auto max-w-6xl px-4">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <PixelStageTag
            stage="STAGE 02"
            biome="BACKGROUND // OVERWORLD TRAIL"
            color="#60A5FA"
          />
          <h2 className="mt-3 flex items-center gap-3 font-pixel text-xl text-[#F4F4F6] sm:text-2xl">
            <PixelBookIcon className="h-7 w-7 shrink-0" />
            <span>ADVENTURE TIMELINE</span>
          </h2>
        </div>

        {/* 2D Overworld Props */}
        <div className="flex items-end gap-4">
          <div className="animate-pixel-float hidden sm:block">
            <PixelCoinIcon className="h-5 w-5" />
          </div>
          <PixelSlime color="#60A5FA" className="h-7 w-9" />
          <PixelSignpost className="h-9 w-9" />
        </div>
      </div>

      {/* RPG Quest-Node Timeline */}
      <div className="relative space-y-6 pl-6 sm:pl-10">
        {/* Vertical pixel rail */}
        <div
          className="absolute bottom-2 left-2.5 top-2 w-1 bg-[#36415E] sm:left-4"
          aria-hidden="true"
        />

        {experiences.map((item, idx) => {
          const meta = KIND_META[item.kind];
          return (
            <article key={item.id} className="relative">
              {/* Pixel Timeline Node */}
              <div
                className="absolute -left-6 top-5 flex h-5 w-5 items-center justify-center border-2 border-[#FFB800] bg-[#121520] sm:-left-8"
                aria-hidden="true"
              >
                <span className="h-2 w-2 bg-[#FFB800]" />
              </div>

              <div className="relative pixel-box p-5 sm:p-6">
                {idx === 0 && <PixelCorners color="#FFB800" />}

                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 border-2 border-[#36415E] bg-[#121520] p-2">
                      <PixelExperienceBadge kind={item.kind} className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`border px-2 py-0.5 font-pixel-alt text-[10px] ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                        {item.period && (
                          <span className="font-mono text-xs text-[#98A2BD]">
                            {item.period}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-pixel-alt text-base font-bold text-[#F4F4F6] sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="font-mono text-xs text-[#2CE8A2]">
                        @ {item.organization}
                      </p>
                    </div>
                  </div>
                </div>

                {item.description && (
                  <p className="mt-4 text-sm leading-relaxed text-[#D6DCE8]">
                    {item.description}
                  </p>
                )}

                {(item.highlights ?? []).length > 0 && (
                  <ul className="mt-4 space-y-1.5 border-t-2 border-[#232A3D] pt-3 font-mono text-xs text-[#98A2BD]">
                    {item.highlights.map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-0.5 text-[#FFB800]">▸</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          );
        })}
      </div>
      </div>
    </section>
  );
}
