"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Monogram } from "@/components/ui/icons";
import { site } from "@/content/site";

const sections = ["Work", "Experience", "Contact"];

export function Navbar({ trackSections = false }: { trackSections?: boolean }) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!trackSections) return;
    const targets = sections.map((label) => document.getElementById(label.toLowerCase()));
    let frame = 0;
    const update = () => {
      frame = 0;
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const marker = Math.max(115, window.innerHeight * .32);
      const section = targets.findLast((el) => el && el.getBoundingClientRect().top <= marker);
      setActive(bottom ? "contact" : section?.id ?? "");
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [trackSections]);

  return (
    <header className="site-header" id="top">
      <nav className="wrap site-nav" aria-label="Primary">
        <Link className="wordmark" href="/#top" aria-label={`${site.shortName}, home`}>
          <Monogram />
        </Link>
        <ul className="nav-links">
          {sections.map((label) => {
            const id = label.toLowerCase();
            return (
              <li key={id}>
                <Link href={`/#${id}`} aria-current={active === id ? "location" : undefined}>{label}</Link>
              </li>
            );
          })}
        </ul>
        <Link className="nav-resume" href="/resume">
          Resume
        </Link>
      </nav>
    </header>
  );
}
