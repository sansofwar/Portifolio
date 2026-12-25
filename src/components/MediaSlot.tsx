import Image from "next/image";
import type { MediaSlotId } from "@/lib/media-slots";

interface MediaSlotProps {
  slot: MediaSlotId;
  available: boolean;
  alt: string;
  aspectClass: string;
  label: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
  compact?: boolean;
  variant?: "photo" | "stamp";
}

export function MediaSlot({
  slot,
  available,
  alt,
  aspectClass,
  label,
  caption,
  className = "",
  imgClassName = "h-full w-full object-cover",
  compact = false,
  variant = "photo",
}: MediaSlotProps) {
  const isStamp = variant === "stamp";

  if (available) {
    return (
      <div
        className={`relative overflow-hidden ${
          isStamp
            ? "rounded-full bg-transparent border-0 p-0"
            : "border border-[var(--border)] bg-[var(--surface-elevated)]"
        } ${aspectClass} ${className}`}
      >
        <Image
          src={`/images/${slot}`}
          alt={alt}
          fill
          unoptimized
          sizes={isStamp ? "160px" : "(max-width: 768px) 100vw, 50vw"}
          className={isStamp ? "h-full w-full object-contain" : imgClassName}
          style={isStamp ? undefined : { filter: "var(--image-filter)" }}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`blueprint-grid relative flex flex-col items-center justify-center overflow-hidden border border-dashed ${
        isStamp
          ? "border-[var(--border-strong)] bg-[var(--stamp-paper-bg)] text-[#14181F]"
          : "border-[var(--border-strong)] bg-[var(--surface-elevated)]"
      } text-center ${aspectClass} ${className}`}
    >
      <div
        className={`flex max-w-[90%] flex-col items-center gap-1.5 ${
          compact ? "px-2 py-2" : "px-4 py-5"
        }`}
      >
        <span
          className={`font-mono-tech rounded-[4px] border px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em] ${
            isStamp
              ? "border-[#C1C8D2] bg-[#EEF0F4] text-[#1847B8]"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]"
          }`}
        >
          {label}
        </span>
        {!compact && (
          <code className="font-mono-tech break-all text-[11px] text-[var(--text-muted)]">
            /images/{slot}
          </code>
        )}
        {caption && !compact && (
          <p className="max-w-[28ch] text-[12px] leading-snug text-[var(--text-secondary)]">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
