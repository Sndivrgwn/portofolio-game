import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config();
import { getDb } from "./index";
import {
  achievements,
  characterProfile,
  devlogs,
  experiences,
  games,
  siteConfig,
  skills,
} from "./schema";

async function seed() {
  const db = getDb();
  console.log("Seeding Pixel-Art Game Portfolio database...");

  // 1. Site Config (singleton id = 1)
  await db
    .insert(siteConfig)
    .values({
      id: 1,
      siteTitle: "PIXEL FORGE // Indie Game Dev Portfolio",
      startScreenHeading: "PIXEL FORGE",
      startScreenSubtitle:
        "Indie Game Developer crafting 16-bit worlds, snappy platformers, and weird gameplay prototypes.",
      bgmDefaultOn: true,
      sfxDefaultOn: true,
      crtDefaultOn: true,
      itchUrl: "https://itch.io",
      githubUrl: "https://github.com",
      linkedinUrl: "https://linkedin.com",
      twitterUrl: "https://x.com",
      contactEmail: "hello@pixelforge.dev",
      maintenanceMode: false,
      maintenanceMessage:
        "CARTRIDGE UNDER MAINTENANCE. BLOW DUST AND TRY AGAIN SOON!",
    })
    .onConflictDoNothing();

  // 2. Character Profile (singleton id = 1)
  await db
    .insert(characterProfile)
    .values({
      id: 1,
      displayName: "SANDI // DEV",
      classTitle: "Indie Game Developer & Pixel Smith",
      level: 24,
      bio: `Halo! Saya seorang **Indie Game Developer** yang fokus membangun game 2D bergaya retro dengan kontrol responsif dan *game feel* yang memuaskan.\n\nSaya suka bereksperimen dengan mekanik baru di *Game Jam*, meracik *pixel art* di Aseprite, dan mendokumentasikan proses pembuatannya di Quest Log.`,
      avatarUrl: "",
      location: "Indonesia",
      availabilityStatus: "Open for Collabs & Game Jams",
    })
    .onConflictDoNothing();

  // 3. Skills
  const existingSkills = await db.select().from(skills);
  if (existingSkills.length === 0) {
    await db.insert(skills).values([
      { name: "Godot Engine", category: "ENGINE", level: 92, sortOrder: 1 },
      { name: "Unity 2D", category: "ENGINE", level: 80, sortOrder: 2 },
      { name: "PICO-8", category: "ENGINE", level: 74, sortOrder: 3 },
      { name: "GDScript", category: "LANGUAGE", level: 94, sortOrder: 4 },
      { name: "C#", category: "LANGUAGE", level: 82, sortOrder: 5 },
      { name: "TypeScript", category: "LANGUAGE", level: 88, sortOrder: 6 },
      { name: "Aseprite", category: "ART_AUDIO", level: 90, sortOrder: 7 },
      { name: "FamiStudio / SFX", category: "ART_AUDIO", level: 72, sortOrder: 8 },
      { name: "LDtk / Tiled", category: "TOOL", level: 85, sortOrder: 9 },
      { name: "Git & GitHub", category: "TOOL", level: 86, sortOrder: 10 },
    ]);
  }

  // 4. Games
  const existingGames = await db.select().from(games);
  let seededGameId: string | null = existingGames[0]?.id ?? null;

  if (existingGames.length === 0) {
    const insertedGames = await db
      .insert(games)
      .values([
        {
          title: "CHRONO DRIFT 199X",
          slug: "chrono-drift-199x",
          tagline: "Action platformer dengan mekanik rewind waktu 3 detik.",
          description: `**Chrono Drift 199X** adalah *precision action-platformer* 16-bit tempat kamu menjelajahi menara jam yang runtuh.\n\n### Fitur Utama\n- Mekanik **Time Rewind** untuk membatalkan kesalahan lompatan.\n- 18 *stage* buatan tangan dengan *secret cassette*.\n- Soundtrack chiptune orisinal.`,
          coverUrl: "",
          galleryUrls: [],
          engine: "Godot 4",
          tools: ["Aseprite", "LDtk", "FamiStudio"],
          genres: ["Platformer", "Action", "Pixel Art"],
          controls: "Arrow Keys / WASD: Move\nZ / Space: Jump\nX / Shift: Rewind Time\nR: Quick Restart",
          status: "RELEASED",
          playUrl: "https://itch.io",
          itchUrl: "https://itch.io",
          githubUrl: "https://github.com",
          isFeatured: true,
          isPublished: true,
          sortOrder: 1,
          releasedAt: new Date("2026-06-15"),
        },
        {
          title: "DUNGEON BREWERY",
          slug: "dungeon-brewery",
          tagline: "Roguelite manajemen kedai ramuan di tengah dungeon.",
          description: `Kumpulkan bahan dari monster dungeon di siang hari, lalu racik ramuan untuk para petualang di malam hari.\n\nDibuat dalam **48 jam** untuk GMTK Game Jam dengan fokus pada *loop* permainan yang cepat dan penuh kejutan.`,
          coverUrl: "",
          galleryUrls: [],
          engine: "Godot 4",
          tools: ["Aseprite", "sfxr"],
          genres: ["Roguelite", "Management", "Game Jam"],
          controls: "WASD: Move\nLeft Click: Attack / Brew\nE: Interact",
          status: "GAME_JAM",
          playUrl: "https://itch.io",
          itchUrl: "https://itch.io",
          isFeatured: true,
          isPublished: true,
          sortOrder: 2,
          releasedAt: new Date("2026-08-20"),
        },
        {
          title: "STARLIGHT COURIER",
          slug: "starlight-courier",
          tagline: "RPG eksplorasi luar angkasa bergaya Game Boy Color.",
          description: `Antar paket lintas koloni bintang menggunakan pesawat tua sambil memperbaiki modul kapal dan mengenal penduduk tiap stasiun.\n\nSaat ini sedang dalam tahap pengembangan *vertical slice* untuk sistem dialog dan peta sektor.`,
          coverUrl: "",
          galleryUrls: [],
          engine: "Godot 4",
          tools: ["Aseprite", "Tiled"],
          genres: ["RPG", "Adventure", "Sci-Fi"],
          controls: "WASD: Pilot Ship\nSpace: Boost\nE: Dock / Talk",
          status: "IN_PROGRESS",
          isFeatured: false,
          isPublished: true,
          sortOrder: 3,
        },
        {
          title: "GRAPPLE LABS",
          slug: "grapple-labs",
          tagline: "Eksperimen fisika grappling hook berbasis pendulum.",
          description: `Prototipe kecil untuk menguji *momentum conservation* pada mekanik tali ayun 2D menggunakan Verlet integration.`,
          coverUrl: "",
          galleryUrls: [],
          engine: "PICO-8",
          tools: ["PICO-8"],
          genres: ["Prototype", "Physics"],
          controls: "Arrows: Move\nZ: Shoot Grapple",
          status: "PROTOTYPE",
          githubUrl: "https://github.com",
          isFeatured: false,
          isPublished: true,
          sortOrder: 4,
        },
      ])
      .returning();

    seededGameId = insertedGames[0]?.id ?? null;
  }

  // 5. Devlogs
  const existingDevlogs = await db.select().from(devlogs);
  if (existingDevlogs.length === 0) {
    await db.insert(devlogs).values([
      {
        gameId: seededGameId,
        title: "Merancang Coyote Time & Jump Buffering yang Terasa Pas",
        slug: "coyote-time-dan-jump-buffering",
        versionLabel: "Devlog #04",
        excerpt:
          "Bagaimana 100ms coyote time dan 120ms jump buffer mengubah kontrol platformer dari kaku menjadi responsif.",
        contentMd: `## Kenapa Platformer Terasa Kaku?\n\nSaat pertama kali menguji **Chrono Drift 199X**, banyak *playtester* merasa tombol lompat tidak merespons di ujung platform.\n\n### Solusi: Dua Timer Sederhana\n1. **Coyote Time (100ms):** Pemain masih bisa melompat sesaat setelah meninggalkan tepi pijakan.\n2. **Jump Buffering (120ms):** Jika pemain menekan tombol lompat beberapa frame sebelum menyentuh tanah, lompatan otomatis dieksekusi saat mendarat.\n\n\`\`\`gdscript\nif coyote_timer > 0.0 and jump_buffer_timer > 0.0:\n    velocity.y = JUMP_VELOCITY\n    coyote_timer = 0.0\n    jump_buffer_timer = 0.0\n\`\`\`\n\nHasilnya langsung terasa signifikan di sesi *playtest* berikutnya!`,
        status: "PUBLISHED",
        publishedAt: new Date("2026-09-10"),
      },
      {
        gameId: null,
        title: "Menjaga Ketajaman Pixel Art di Layar Resolusi Modern",
        slug: "ketajaman-pixel-art-resolusi-modern",
        versionLabel: "Devlog #03",
        excerpt:
          "Catatan teknis tentang integer scaling, pixel snapping, dan menghindari mixels saat menggabungkan UI dan sprite.",
        contentMd: `## Musuh Utama Pixel Art: Mixels\n\n*Mixels* terjadi ketika ukuran piksel antar elemen tidak seragam—misalnya sprite 16x16 diperbesar 3x, tetapi UI memakai ketebalan garis 1px.\n\n### Aturan yang Saya Pakai\n- Selalu gunakan **integer scaling** untuk kamera game.\n- Kunci grid UI pada kelipatan \`4px\` atau \`8px\`.\n- Terapkan \`image-rendering: pixelated\` untuk semua aset web portofolio.`,
        status: "PUBLISHED",
        publishedAt: new Date("2026-08-02"),
      },
    ]);
  }

  // 6. Experiences / Background
  const existingExp = await db.select().from(experiences);
  if (existingExp.length === 0) {
    await db.insert(experiences).values([
      {
        title: "Indie Game Developer & Pixel Artist",
        organization: "Pixel Forge (Independent)",
        kind: "WORK",
        period: "2024 – Sekarang",
        description:
          "Merancang, memprogram, dan menggambar aset pixel art 2D untuk proyek game indie serta prototipe mekanik eksperimental.",
        highlights: [
          "Merilis 4+ game playable di itch.io dengan fokus pada game feel 16-bit",
          "Membangun pipeline aset Aseprite → LDtk → Godot 4 secara mandiri",
        ],
        sortOrder: 1,
      },
      {
        title: "Gameplay Programmer (Freelance)",
        organization: "Indie Studio Collaborations",
        kind: "WORK",
        period: "2023 – 2024",
        description:
          "Membantu pengembangan sistem combat 2D, state machine karakter, dan UI dialog RPG untuk beberapa tim indie lokal.",
        highlights: [
          "Implementasi sistem inventory, save/load, dan boss AI berbasis state machine",
          "Optimasi performa 60 FPS pada build WebGL / HTML5",
        ],
        sortOrder: 2,
      },
      {
        title: "S1 Teknik Informatika / Ilmu Komputer",
        organization: "Universitas",
        kind: "EDUCATION",
        period: "2021 – 2025",
        description:
          "Fokus pada rekayasa perangkat lunak, grafika komputer 2D, dan kecerdasan buatan untuk perilaku NPC game.",
        highlights: [
          "Aktif di komunitas pengembangan game kampus & rutin ikut Game Jam",
        ],
        sortOrder: 3,
      },
    ]);
  }

  // 7. Achievements / Trophy Room
  const existingAch = await db.select().from(achievements);
  if (existingAch.length === 0) {
    await db.insert(achievements).values([
      {
        title: "1st Place — Best Gameplay & Mechanics",
        event: "Indie Pixel Game Jam 2026",
        rank: "1ST PLACE",
        year: "2026",
        icon: "TROPHY",
        description:
          "Meraih juara 1 kategori Gameplay melalui mekanik time-rewind 3 detik di Chrono Drift 199X dari 120+ peserta.",
        proofUrl: "https://itch.io",
        sortOrder: 1,
      },
      {
        title: "Best 2D Pixel Art Direction",
        event: "Nusantara Game Dev Fest",
        rank: "BEST ART",
        year: "2025",
        icon: "CROWN",
        description:
          "Penghargaan arahan visual 16-bit terbaik berkat konsistensi palet warna terbatas dan animasi sprite karakter.",
        proofUrl: "",
        sortOrder: 2,
      },
      {
        title: "Top 10 Finalist — 48H Game Jam",
        event: "GMTK / Global Game Jam Showcase",
        rank: "TOP 10",
        year: "2025",
        icon: "MEDAL",
        description:
          "Masuk 10 besar lewat game roguelite manajemen kedai ramuan Dungeon Brewery yang selesai dalam 48 jam.",
        proofUrl: "",
        sortOrder: 3,
      },
      {
        title: "Community Choice Favorite",
        event: "Retro Arcade Showcase",
        rank: "FAVORITE",
        year: "2024",
        icon: "STAR",
        description:
          "Dipilih langsung oleh pemain sebagai prototipe paling seru untuk dimainkan ulang di sesi showcase.",
        proofUrl: "",
        sortOrder: 4,
      },
    ]);
  }

  console.log("Seed completed!");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exitCode = 1;
});
