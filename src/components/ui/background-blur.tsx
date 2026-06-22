import React from "react";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
};

export function BackgroundBlur({ className }: Props) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute top-0 left-0 -z-10 h-full w-full overflow-hidden",
        className,
      )}
    >
      <div className="absolute -top-28 -left-16 h-[24rem] w-[24rem] rounded-full bg-[#FF6D20]/14 blur-3xl md:-top-24 md:h-[28rem] md:w-[28rem]" />
      <div className="absolute top-8 right-[-7rem] h-[25rem] w-[25rem] rounded-full bg-[#7B9FAD]/18 blur-3xl md:top-0 md:h-[34rem] md:w-[34rem]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/45 via-transparent to-transparent" />
    </div>
  );
}
