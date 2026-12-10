"use client";

import { useRef, useState } from "react";
import { Upload, Link as LinkIcon, Loader2, X } from "lucide-react";

interface MediaInputProps {
  name: string;
  label: string;
  value: string;
  onChange: (url: string) => void;
  kind?: "image" | "audio";
  folder?: string;
  placeholder?: string;
  helperText?: string;
}

export function MediaInput({
  name,
  label,
  value,
  onChange,
  kind = "image",
  folder = "media",
  placeholder,
  helperText,
}: MediaInputProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const accept = kind === "audio" ? ".mp3,.ogg,audio/mpeg,audio/ogg" : ".png,.gif,.webp,image/png,image/gif,image/webp";

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      fd.append("kind", kind);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload gagal.");
      } else if (data.url) {
        onChange(data.url);
      }
    } catch {
      setError("Terjadi kesalahan jaringan saat mengunggah.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block font-mono text-xs font-semibold uppercase text-[#D6DCE8]"
      >
        {label}
      </label>

      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <LinkIcon className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6E7A99]" />
          <input
            id={name}
            name={name}
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={
              placeholder ||
              (kind === "audio"
                ? "https://... (.mp3 / .ogg)"
                : "https://... (.png / .gif / .webp)")
            }
            className="w-full border-2 border-[#36415E] bg-[#121520] py-2 pl-9 pr-8 font-mono text-xs text-[#F4F4F6] placeholder:text-[#526288] focus:border-[#FFB800] focus:outline-none"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6E7A99] hover:text-[#FF6B9D]"
              title="Clear URL"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <input
          ref={fileRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => fileRef.current?.click()}
          className="inline-flex items-center justify-center gap-2 border-2 border-[#526288] bg-[#232A3D] px-3 py-2 font-mono text-xs text-[#F4F4F6] hover:border-[#2CE8A2] hover:text-[#2CE8A2] disabled:opacity-50"
        >
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Upload className="h-3.5 w-3.5" />
          )}
          <span>{uploading ? "UPLOADING..." : "UPLOAD BLOB"}</span>
        </button>
      </div>

      {helperText && (
        <p className="font-mono text-[11px] text-[#6E7A99]">{helperText}</p>
      )}

      {error && (
        <p className="border border-[#FF6B9D]/50 bg-[#FF6B9D]/10 px-2.5 py-1.5 font-mono text-xs text-[#FF6B9D]">
          {error}
        </p>
      )}

      {value && kind === "image" && (
        <div className="mt-2 inline-block border-2 border-[#36415E] bg-[#0D1019] p-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Preview"
            className="max-h-28 w-auto object-contain pixelated"
          />
        </div>
      )}

      {value && kind === "audio" && (
        <audio controls src={value} className="mt-2 h-8 w-full max-w-sm" />
      )}
    </div>
  );
}
