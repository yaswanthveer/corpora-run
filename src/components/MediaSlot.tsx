"use client";

import React, { useState } from "react";
import Image from "next/image";

interface MediaSlotProps {
  src: string;
  alt: string;
  type?: "image" | "video";
  className?: string;
  poster?: string;
  placeholderLabel?: string;
}

export function MediaSlot({
  src,
  alt,
  type = "image",
  className = "",
  poster,
  placeholderLabel,
}: MediaSlotProps) {
  const [error, setError] = useState(false);
  
  const displayLabel = placeholderLabel || src.split("/").pop() || "Media Slot";

  if (error) {
    return (
      <div
        className={`flex items-center justify-center bg-surface border border-dashed border-border p-4 ${className}`}
      >
        <span className="text-muted text-sm text-center">{displayLabel}</span>
      </div>
    );
  }

  if (type === "video") {
    return (
      <video
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        onError={() => setError(true)}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={`object-cover ${className}`}
      onError={() => setError(true)}
      unoptimized
    />
  );
}
