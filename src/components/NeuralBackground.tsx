"use client";

import dynamic from "next/dynamic";

const ApiNetworkCanvas = dynamic(() => import("./ApiNetworkCanvas"), {
  ssr: false,
});

export function NeuralBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[620px] overflow-hidden"
      style={{
        maskImage: "linear-gradient(to bottom, #000 62%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, #000 62%, transparent 100%)",
      }}
    >
      <ApiNetworkCanvas />
    </div>
  );
}
