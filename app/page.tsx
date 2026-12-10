import type { Metadata } from "next";
import {
  getAchievements,
  getCharacterProfile,
  getExperiences,
  getPublishedDevlogs,
  getPublishedGames,
  getSiteConfig,
  getSkills,
} from "@/lib/data";
import { RetroProvider } from "@/components/retro-provider";
import { StartScreen } from "@/components/public/start-screen";
import { CharacterSheet } from "@/components/public/character-sheet";
import { BackgroundSection } from "@/components/public/background-section";
import { TrophyRoom } from "@/components/public/trophy-room";
import { GameGallery } from "@/components/public/game-gallery";
import { QuestLogSection } from "@/components/public/quest-log-section";
import { ContactFooter } from "@/components/public/contact-footer";
import { Wrench } from "lucide-react";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSiteConfig();
  return {
    title: config.siteTitle,
    description: config.startScreenSubtitle,
    openGraph: {
      title: config.siteTitle,
      description: config.startScreenSubtitle,
      type: "website",
    },
  };
}

export default async function HomePage() {
  const [
    siteConfig,
    character,
    skills,
    experiences,
    achievements,
    games,
    devlogs,
  ] = await Promise.all([
    getSiteConfig(),
    getCharacterProfile(),
    getSkills(),
    getExperiences(),
    getAchievements(),
    getPublishedGames(),
    getPublishedDevlogs(),
  ]);

  if (siteConfig.maintenanceMode) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#121520] px-4 text-center pixel-grid-bg">
        <div className="pixel-box-amber max-w-lg p-8">
          <Wrench className="mx-auto mb-4 h-12 w-12 text-[#FFB800]" />
          <h1 className="font-pixel text-base text-[#FFB800] sm:text-lg">
            MAINTENANCE MODE
          </h1>
          <p className="mt-4 font-mono text-sm leading-relaxed text-[#D6DCE8]">
            {siteConfig.maintenanceMessage}
          </p>
        </div>
      </main>
    );
  }

  return (
    <RetroProvider
      bgmUrl={siteConfig.bgmUrl}
      sfxHoverUrl={siteConfig.sfxHoverUrl}
      sfxClickUrl={siteConfig.sfxClickUrl}
    >
      <div className="flex min-h-screen flex-col">
        <StartScreen
          siteConfig={siteConfig}
          character={character}
          gameCount={games.length}
          devlogCount={devlogs.length}
          achievementCount={achievements.length}
        />

        <main className="flex-1">
          <CharacterSheet
            character={character}
            skills={skills}
            gameCount={games.length}
            achievementCount={achievements.length}
          />
          <BackgroundSection experiences={experiences} />
          <TrophyRoom achievements={achievements} />
          <GameGallery games={games} />
          <QuestLogSection devlogs={devlogs} />
        </main>

        <ContactFooter siteConfig={siteConfig} />
      </div>
    </RetroProvider>
  );
}
