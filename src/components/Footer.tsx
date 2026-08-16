import React from "react";
import Link from "next/link";
import Image from "next/image";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-inverse text-content-inverse py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-2 flex flex-col gap-6">
            <Link href="/">
              <Image
                src="/brand/cpr.png"
                alt="Corpora Run Logo Mark"
                width={48}
                height={48}
                className="object-contain"
              />
            </Link>
            <p className="text-xl font-medium tracking-tight text-content-inverse max-w-sm">
              Real-World Data Operations.
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-sm uppercase tracking-widest text-muted">Navigation</h4>
            <nav className="flex flex-col gap-3">
              <Link href="/contact" className="text-content-inverse hover:text-muted transition-colors">Start a Project</Link>
            </nav>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-sm uppercase tracking-widest text-muted">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:yaswanthveer1233@gmail.com" className="text-content-inverse hover:text-muted transition-colors">yaswanthveer1233@gmail.com</a>
              <a href="https://www.linkedin.com/in/yaswanthveer-k/" target="_blank" rel="noopener noreferrer" className="text-content-inverse hover:text-muted transition-colors">LinkedIn</a>
              <a href="https://x.com/YaswanthVeer1" target="_blank" rel="noopener noreferrer" className="text-content-inverse hover:text-muted transition-colors">X</a>
            </div>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-border/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted text-sm">
            &copy; {currentYear} Corpora Run. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
