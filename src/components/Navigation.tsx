"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);



  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-primary/80 backdrop-blur-md border-b border-border py-4"
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="relative z-50 flex items-center gap-2">
            <img
              src="/brand/corporarun.png"
              alt="Corpora Run"
              className="h-10 md:h-12 w-auto invert dark:invert-0"
            />
          </Link>

          {/* Right Side CTA */}
          <div className="flex items-center gap-4">
            <Button href="/contact" className="px-6 py-2.5 text-sm md:text-base md:px-8 md:py-4">Start a Project</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
