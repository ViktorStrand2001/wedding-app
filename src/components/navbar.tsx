import type { MouseEvent } from "react";

function flashLink(event: MouseEvent<HTMLAnchorElement>) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  event.currentTarget.animate(
    [
      { color: "#3f302b", textShadow: "0 0 0 rgba(139, 111, 97, 0)" },
      { color: "#8b6f61", textShadow: "0 0 8px rgba(139, 111, 97, 0.75)" },
      { color: "#3f302b", textShadow: "0 0 0 rgba(139, 111, 97, 0)" },
    ],
    { duration: 450, easing: "ease-in-out" },
  );
}

export default function Navbar() {
  return (
    <nav className="flex h-20 w-full items-center justify-center bg-[#f5efe8]/95 px-6 text-center font-['Cormorant_Garamond'] text-lg text-[#3f302b] shadow-[0_4px_20px_rgba(63,48,43,0.12)] backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3">
        <a href="#first-look" onClick={flashLink} className="transition-[color,text-shadow] duration-200 hover:text-[#8b6f61] hover:[text-shadow:0_0_8px_rgba(139,111,97,0.55)]">
          Start
        </a>
        <a href="#info" onClick={flashLink} className="transition-[color,text-shadow] duration-200 hover:text-[#8b6f61] hover:[text-shadow:0_0_8px_rgba(139,111,97,0.55)]">
          Information
        </a>
        <a href="#program" onClick={flashLink} className="transition-[color,text-shadow] duration-200 hover:text-[#8b6f61] hover:[text-shadow:0_0_8px_rgba(139,111,97,0.55)]">
          Program
        </a>
        <a href="#osa" onClick={flashLink} className="transition-[color,text-shadow] duration-200 hover:text-[#8b6f61] hover:[text-shadow:0_0_8px_rgba(139,111,97,0.55)]">
          OSA
        </a>
      </div>
    </nav>
  );
}
