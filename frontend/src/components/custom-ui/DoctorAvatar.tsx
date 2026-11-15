import { useState } from "react";
import api from "@/APIs/api";
import { avatarTint, initialsOf } from "@/components/layouts/DoctorRow.utils";

function resolvePhotoUrl(url?: string | null): string | null {
  if (!url) return null;
  if (url.startsWith("/")) return `${api.defaults.baseURL ?? ""}${url}`;
  return url;
}

/**
 * Round avatar: shows the initials right away and swaps in the photo once it
 * has actually loaded. A broken or very slow image URL keeps the initials
 * instead of a broken-image icon.
 */
export function DoctorAvatar({
  id,
  name,
  photoUrl,
  className = "h-28 w-28 text-3xl",
}: {
  id: string;
  name: string;
  photoUrl?: string | null;
  className?: string;
}) {
  const src = resolvePhotoUrl(photoUrl);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const loaded = src !== null && loadedSrc === src;

  console.log("DoctorAvatar", { id, name, photoUrl, src, loadedSrc, failedSrc, loaded });

  return (
    <span
      className={`relative flex flex-none items-center justify-center overflow-hidden rounded-full font-extrabold ${avatarTint(id)} ${className}`}
    >
      <span aria-hidden={loaded}>{initialsOf(name)}</span>
      {src && failedSrc !== src && (
        <img
          src={src}
          alt={name}
          loading="lazy"
          onLoad={() => setLoadedSrc(src)}
          onError={() => setFailedSrc(src)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </span>
  );
}
