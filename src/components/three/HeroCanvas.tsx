"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full animate-pulse rounded-full bg-linear-to-br from-accent/20 via-transparent to-accent-2/20 blur-2xl" />
  ),
});

export default function HeroCanvas() {
  return (
    <div className="h-full w-full">
      <HeroScene />
    </div>
  );
}
