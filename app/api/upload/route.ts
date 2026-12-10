import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { getAdminSession } from "@/lib/auth";

const ALLOWED_IMAGE_EXT = [".png", ".gif", ".webp"];
const ALLOWED_AUDIO_EXT = [".mp3", ".ogg"];
const ALLOWED_MIME_TYPES = new Set([
  "image/png",
  "image/gif",
  "image/webp",
  "audio/mpeg",
  "audio/mp3",
  "audio/ogg",
]);

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      {
        error:
          "BLOB_READ_WRITE_TOKEN belum dikonfigurasi. Gunakan opsi input URL langsung atau tambahkan token Vercel Blob di .env.local.",
      },
      { status: 503 }
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folder = String(formData.get("folder") || "uploads").replace(
      /[^a-z0-9-_]/gi,
      ""
    );
    const kind = String(formData.get("kind") || "image"); // 'image' | 'audio'

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "File tidak ditemukan dalam request." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "Ukuran file harus antara 1 byte hingga 10 MB." },
        { status: 400 }
      );
    }

    const lowerName = file.name.toLowerCase();
    const allowedExt =
      kind === "audio" ? ALLOWED_AUDIO_EXT : ALLOWED_IMAGE_EXT;
    const hasValidExt = allowedExt.some((ext) => lowerName.endsWith(ext));

    if (!hasValidExt || (file.type && !ALLOWED_MIME_TYPES.has(file.type))) {
      return NextResponse.json(
        {
          error:
            kind === "audio"
              ? "Format audio harus .mp3 atau .ogg."
              : "Format gambar harus .png, .gif, atau .webp.",
        },
        { status: 400 }
      );
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const blob = await put(`${folder}/${safeName}`, file, {
      access: "public",
      addRandomSuffix: true,
    });

    return NextResponse.json({ url: blob.url });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Gagal mengunggah file ke Blob.",
      },
      { status: 500 }
    );
  }
}
