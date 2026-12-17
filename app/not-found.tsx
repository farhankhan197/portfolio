"use client";

import Link from "next/link";
import { Doto } from "next/font/google";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";

const doto = Doto({ subsets: ["latin"], weight: "900", display: "swap" });

export default function NotFound() {
  return (
    <>
      <Navbar />
      <div id="main-content" className="lost">
        <div className="beacon">
          <h1 className={doto.className}>404</h1>
          <svg viewBox="0 0 200 120" aria-hidden="true" fill="none" stroke="currentColor">
            <path d="M-224 117Q-128 -12 45 44" strokeDasharray="2 8" opacity=".55" />
            <g className="ship" strokeWidth="1.7" strokeLinejoin="round">
              <g transform="translate(103 54) rotate(26)">
                <path d="M-51 0H51M0-21V-44M0 21V37M12 22V47" />
                <g fill="var(--background)">
                  <rect x="-16" y="-22" width="32" height="44" rx="4" />
                  <path d="M-16-14H16M-16 13H16M-10 22L-14 29H14L10 22" />
                  <path d="M-21-41Q0-12 21-41Z" />
                  <circle cy="-49" r="2.2" fill="currentColor" />
                  {[-80, 24].map(x => (
                    <g key={x} transform={`translate(${x} -15)`}>
                      <rect width="56" height="30" rx="1" />
                      <path d="M0 15H56M14 0V30M28 0V30M42 0V30" />
                      <path d="M0 7H56M0 23H56" opacity=".4" strokeWidth=".7" />
                    </g>
                  ))}
                </g>
                <path d="M-10-6H10M-10 0H10M-10 6H10M0-49V-41" />
                <circle cx="12" cy="47" r="2" fill="currentColor" />
              </g>
            </g>
          </svg>
        </div>
        <h2>Page Not Found</h2>
        <p>The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <Link href="/"><ArrowLeft size={16} />Go Home</Link>
      </div>
    </>
  );
}
