import Image from "next/image";

type BrandEmblemSize = "sm" | "md" | "lg";

interface BrandEmblemProps {
  size?: BrandEmblemSize;
  priority?: boolean;
  className?: string;
  decorative?: boolean;
}

const SIZE_STYLES: Record<
  BrandEmblemSize,
  {
    raccoon: string;
    raccoonOffset: string;
    sizes: string;
    text: string;
    slash: string;
    dot: string;
    zzz: string;
  }
> = {
  sm: {
    raccoon: "w-[36px] h-auto",
    raccoonOffset: "-mb-[4px] -ml-[3px]",
    sizes: "36px",
    text: "text-[17px]",
    slash: "h-3.5 w-[2.5px] ml-0.5",
    dot: "h-1 w-1 ml-0.5 mb-[1px]",
    zzz: "text-[7px] -top-1 left-0.5",
  },
  md: {
    raccoon: "w-[46px] h-auto",
    raccoonOffset: "-mb-[5px] -ml-[4px]",
    sizes: "46px",
    text: "text-[22px]",
    slash: "h-[18px] w-[3px] ml-0.5",
    dot: "h-1.5 w-1.5 ml-0.5 mb-[2px]",
    zzz: "text-[8px] -top-1 left-0.5",
  },
  lg: {
    raccoon: "w-[88px] h-auto",
    raccoonOffset: "-mb-[9px] -ml-[6px]",
    sizes: "88px",
    text: "text-[42px]",
    slash: "h-[35px] w-[4.5px] ml-1",
    dot: "h-2 w-2 ml-0.5 mb-[3px]",
    zzz: "text-[11px] -top-1.5 left-1",
  },
};

export function BrandEmblem({
  size = "md",
  priority = false,
  className = "",
  decorative = false,
}: BrandEmblemProps) {
  const styles = SIZE_STYLES[size];

  return (
    <span
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : "Marca SV - Samuel Vitor"}
      className={`group/brand relative inline-flex shrink-0 select-none flex-col items-start leading-none ${className}`}
    >
      <span className={`relative z-10 inline-flex items-end ${styles.raccoonOffset}`}>
        <Image
          src="/brand/sleeping-raccoon.png"
          alt=""
          width={320}
          height={179}
          sizes={styles.sizes}
          priority={priority}
          className={`pointer-events-none select-none dark:drop-shadow-[0_0_6px_rgba(248,250,252,0.16)] ${styles.raccoon}`}
        />

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute font-mono font-bold text-[#059669] opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover/brand:opacity-100 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover/brand:-translate-y-0.5 dark:text-[#10B981] ${styles.zzz}`}
        >
          z
        </span>
      </span>

      <span className="inline-flex items-end leading-none">
        <span
          className={`font-display font-extrabold tracking-[-0.06em] text-[#0F1117] dark:text-[#F8FAFC] ${styles.text}`}
        >
          sv
        </span>
        <span
          aria-hidden="true"
          className={`inline-block -skew-x-[20deg] rounded-full bg-gradient-to-t from-[#059669] to-[#6366F1] transition-transform duration-200 group-hover:translate-x-[1px] group-hover/brand:translate-x-[1px] dark:from-[#10B981] dark:to-[#6366F1] ${styles.slash}`}
        />
        <span
          aria-hidden="true"
          className={`inline-block rounded-full bg-[#059669] dark:bg-[#10B981] ${styles.dot}`}
        />
      </span>
    </span>
  );
}
