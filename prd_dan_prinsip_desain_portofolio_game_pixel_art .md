# Product Requirements Document (PRD) & Prinsip Desain

**Proyek:** Personal Pixel-Art Game Developer Portfolio & Admin Dashboard  
**Tipe Proyek:** Personal Website & Self-Hosted CMS  
**Tech Stack Utama:** Next.js (App Router), Neon (Serverless Postgres), Vercel  
**Status:** Draft v1.1

---

## 1. Product Requirements Document (PRD)

### 1.1 Ringkasan Produk
Website portofolio pribadi bertema game klasik (*pixel art*) yang berfungsi untuk memamerkan karya pengembangan game, eksperimen mekanik (*prototype*), serta catatan pengembangan (*devlog*). Seluruh konten pada halaman utama dapat dikelola secara mandiri melalui halaman **Admin Dashboard** pribadi tanpa perlu menyentuh kode sumber setelah *deployment*.

### 1.2 Tujuan & Target Audiens
* **Tujuan Pribadi:** Menjadi identitas digital sebagai *game developer*, tempat mendokumentasikan progres belajar/berkarya, serta mempermudah orang lain mencoba game yang dibuat.
* **Target Audiens:** Recruiter industri kreatif/game, sesama *indie developer*, kolaborator potensial, dan pemain yang tertarik mencoba game.

### 1.3 Arsitektur & Fitur Utama

#### A. Halaman Publik (Player View)
1. **Start Screen (Landing / Hero Section):**
   * Tampilan layaknya layar pembuka game RPG/Arcade klasik dengan menu navigasi utama (`[ START / GAMES ]`, `[ CHARACTER / ABOUT ]`, `[ QUEST LOG / DEVLOG ]`, `[ CONTACT ]`).
   * Karakter avatar *pixel art* pribadi dengan animasi *idle* ringan dan sapaan singkat.
2. **Game Cartridge Gallery (Portfolio Showcase):**
   * Grid kartu proyek game yang dapat difilter berdasarkan status (`Released`, `In Progress`, `Game Jam`, `Prototype`).
   * **Halaman/Modal Detail Game:** Menampilkan *screenshot* atau GIF *gameplay*, sinopsis, *engine* & *tools* yang digunakan, kontrol permainan, serta tombol aksi (*Play in Browser / WebGL*, *Download Build*, atau link ke halaman *itch.io* / *GitHub*).
3. **Character Sheet (About & Tech Stack):**
   * Profil diri yang dikemas dalam format status karakter game (*Class/Role*, Bio singkat, dan *Skill Tree* atau *Inventory Tools* seperti Game Engine, bahasa pemrograman, hingga software desain/audio).
4. **Quest Log (Devlog & Changelog):**
   * Daftar catatan pengembangan game pribadi, cerita di balik pembuatan mekanik tertentu, atau pembaruan versi (*patch notes*).
5. **Retro Audio & Display Toggle:**
   * Kontrol cepat di sudut layar untuk mengaktifkan/mematikan efek suara 8-bit (*SFX hover/click*) serta opsi *CRT Scanline Effect* (opsional, *default off* demi kenyamanan mata).

#### B. Halaman Dashboard Pribadi (Admin CMS)
Karena ini adalah portofolio pribadi, sistem autentikasi dirancang khusus untuk **akun tunggal (Single-Admin)** yang ringan namun aman. Semua perubahan data di sini langsung memperbarui tampilan Halaman Publik secara dinamis (menggunakan `revalidatePath` / `revalidateTag` di Next.js agar halaman langsung *update* seketika tanpa menunggu *build* ulang):

| Modul Dashboard | Fungsi & Kontrol Manajemen Data |
| :--- | :--- |
| **1. Admin Login** | Halaman login tersembunyi (`/admin/login`) dengan proteksi kredensial tunggal + sesi terenkripsi. |
| **2. Dashboard Overview** | Ringkasan jumlah game terpublikasi, total devlog, status koneksi database, dan tombol pintasan (*Quick Actions*) untuk tambah game/devlog baru. |
| **3. Game Manager (CRUD)** | Tambah, edit, hapus, *pin* game unggulan (*Featured*), dan atur urutan tampil. Input mencakup: Judul, Slug, Cover Pixel Art, Galeri GIF/Screenshot, Deskripsi, Engine, Tag Genre, Status Rilis, dan URL *itch.io* / *Playable Web*. |
| **4. Devlog / Quest Editor** | Editor Markdown dengan *live preview* untuk menulis catatan pengembangan, menautkan devlog ke game tertentu, mengatur versi (`v1.0`, `Devlog #04`), dan toggle status `Draft` / `Published`. |
| **5. Character & Skill Editor** | Mengubah nama tampilan, *Class/Title* (misal: *Indie Game Dev*), bio profil, unggah *sprite* avatar baru, serta mengelola daftar *skills* beserta level kemahiran (`1–99` atau persentase). |
| **6. Site & Social Config** | Mengatur teks *Start Screen*, mengunggah audio latar/SFX opsional, mengelola tautan eksternal (itch.io, GitHub, LinkedIn, Email), dan toggle mode *Maintenance*. |

---

## 2. Rekomendasi Tech Stack (Next.js + Neon + Vercel)

Kombinasi **Next.js + Neon + Vercel** sangat ideal untuk portofolio pribadi karena memiliki *free tier* yang sangat lega, performa *cold-start* yang cepat, dan alur *deployment* otomatis dari GitHub.

| Lapisan Teknologi | Pilihan Rekomendasi | Alasan & Peran dalam Proyek |
| :--- | :--- | :--- |
| **Framework Utama** | **Next.js (App Router) + TypeScript** | Mendukung Server Components untuk halaman publik (SEO bagus & loading instan) serta Server Actions untuk mutasi data di Dashboard tanpa perlu membuat banyak API route manual. |
| **Styling & UI** | **Tailwind CSS** + Custom Pixel CSS Utilities | Memudahkan pembuatan sistem grid piksel (`4px`/`8px`), warna tema terpusat, dan *stepped pixel borders*. |
| **Database** | **Neon (Serverless PostgreSQL)** | Database Postgres berbasis *cloud* dengan fitur *autoscaling* & *branching* (bisa punya database `dev` dan `prod` terpisah). |
| **ORM / Query Builder** | **Drizzle ORM** (atau Prisma) | **Drizzle** sangat direkomendasikan untuk Vercel + Neon karena ukuran *bundle*-nya sangat kecil, tipe data TypeScript ketat, dan latensi *serverless* yang nyaris nol. |
| **Autentikasi Admin** | **Auth.js (NextAuth v5)** atau **Simple JWT Session (`jose`)** | Karena hanya untuk 1 admin (kamu sendiri), kredensial bisa disimpan di *Environment Variables* (`ADMIN_EMAIL` & `ADMIN_PASSWORD_HASH`) lalu dikelola lewat cookie HTTP-Only menggunakan `jose` atau Auth.js Credentials Provider. |
| **Media & Asset Storage** | **UploadThing** atau **Vercel Blob** / **Cloudinary** | Karena Vercel bersifat *serverless* (tidak bisa menyimpan file unggahan secara lokal di folder proyek), gambar *sprite*, GIF *gameplay*, dan *cover* game dari dashboard diunggah ke *object storage* lalu URL-nya disimpan di Neon. |
| **Hosting & CI/CD** | **Vercel** | Integrasi native dengan Next.js dan Neon, mendukung *On-Demand Revalidation* sehingga perubahan dari dashboard langsung tayang secara *real-time* dengan kecepatan CDN. |

---

## 3. Prinsip Desain (Design Principles)

Agar tema *pixel art* tetap terlihat modern, profesional, dan nyaman dibaca oleh pengunjung maupun saat kamu mengelola konten di dashboard:

### 3.1 Crisp Pixel Integrity (Ketajaman Piksel Konsisten)
* **Anti-Blur Rendering:** Wajib menerapkan properti CSS `image-rendering: pixelated;` (dan `crisp-edges`) pada seluruh elemen gambar *sprite*, ikon, dan *thumbnail* agar aset resolusi rendah tetap tajam saat diperbesar.
* **Skala Grid Terkunci:** Gunakan kelipatan ukuran piksel yang konsisten (basis `4px` atau `8px`) untuk *border*, *padding*, dan ukuran ikon agar tidak terjadi distorsi piksel (*mixels* — pencampuran piksel besar dan kecil dalam satu elemen).
* **Stepped Pixel Borders:** Gunakan teknik sudut patah khas kotak dialog RPG (via *box-shadow* bertingkat atau *clip-path*) alih-alih `border-radius` melengkung standar.

### 3.2 Dual-Tone Contrast & Readability (Keterbacaan di Atas Estetika)
* **Tipografi Hibrida:** Gunakan font *pixel* (seperti *Press Start 2P*, *Silkscreen*, atau *Pixelify Sans*) **hanya** untuk judul utama, label tombol, dan angka statistik. Untuk paragraf deskripsi game, devlog, dan antarmuka dashboard, gunakan font *monospace* atau *sans-serif* yang bersih (seperti *JetBrains Mono* atau *Space Grotesk*) agar teks panjang tidak melelahkan mata.
* **Palet Warna Terbatas:** Pilih palet warna harmonis layaknya konsol retro (misal: latar gelap *deep midnight* `#121520` sebagai kanvas utama, satu warna aksen cerah untuk fokus/interaksi seperti *amber gold* `#FFB800` atau *mint green* `#2CE8A2`, serta teks putih hangat `#F4F4F6`).

### 3.3 Diegetic Game Feedback (Umpan Balik Layaknya Game)
* **Interaksi Taktil:** Setiap tombol yang diarahkan kursor (*hover*) memunculkan ikon panah/kursor tangan piksel di sisi kiri, pergeseran posisi vertikal `2px` saat ditekan (*active state*), dan suara *blip* lembut (jika audio diaktifkan pengunjung).
* **Transisi Cepat:** Gunakan transisi instan atau efek *stepped animation* (`150ms–200ms`) agar navigasi terasa responsif layaknya gim konsol 16-bit.

### 3.4 Functional Minimalism pada Halaman Dashboard
* **Pemisahan Konteks Visual:** Halaman publik kaya akan nuansa RPG dan ornamen *pixel*, sedangkan **Halaman Dashboard mengutamakan efisiensi kerja**. Pertahankan palet warna gelap dan aksen font tema agar tetap selaras, namun hilangkan animasi berlebih dan efek suara di area admin agar proses mengunggah aset dan menulis devlog terasa cepat dan bebas distraksi.
* **Live Preview Card:** Sediakan pratinjau langsung (*preview*) kartu game dan *character sheet* di dalam form dashboard sehingga kamu bisa melihat hasil akhir sebelum menekan tombol simpan.

### 3.5 Asset-First Showcase (Karya Sebagai Pusat Perhatian)
* Bingkai jendela RPG dan elemen UI tidak boleh lebih mencolok daripada *screenshot* atau GIF *gameplay* yang dipamerkan. Jaga latar belakang kartu game tetap netral agar warna-warni karya game kamu menjadi fokus utama pengunjung.

---

## 4. Kebutuhan Non-Fungsional
* **Keamanan:** Proteksi penuh seluruh rute `/admin/*` menggunakan *Next.js Middleware*, validasi tipe dan ukuran file unggahan (hanya `.png`, `.gif`, `.webp`, `.mp3`/`.ogg`), serta sanitasi konten Markdown sebelum dirender.
* **Responsivitas:** Tata letak publik dan dashboard beradaptasi mulus dari layar monitor desktop hingga layar ponsel (*mobile-friendly navigation*).
* **SEO & OpenGraph:** Metadata dinamis pada halaman detail game dan devlog menggunakan `generateMetadata` Next.js agar ketika tautan game dibagikan ke Discord, X (Twitter), atau LinkedIn, muncul *preview* gambar *cover* dan deskripsi game secara otomatis.