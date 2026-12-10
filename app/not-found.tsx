import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#121520] px-4 text-center pixel-grid-bg">
      <div className="pixel-box-amber max-w-md p-8">
        <p className="font-pixel text-2xl text-[#FFB800]">404</p>
        <h1 className="mt-3 font-pixel text-sm text-[#F4F4F6]">
          GAME OVER // PAGE NOT FOUND
        </h1>
        <p className="mt-4 font-mono text-xs leading-relaxed text-[#98A2BD]">
          Cartridge atau halaman yang kamu cari tidak ditemukan di slot memori.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="pixel-btn pixel-btn-primary px-5 py-2.5 font-pixel text-[10px]"
          >
            RETURN TO START SCREEN
          </Link>
        </div>
      </div>
    </main>
  );
}
