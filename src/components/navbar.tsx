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

export default function Navbar({ isVisible }: { isVisible: boolean }) {
  return (
    <nav
      aria-label="Huvudmeny"
      aria-hidden={!isVisible}
      className={`mx-auto flex h-14 w-fit max-w-[calc(100%-2rem)] items-center justify-center rounded-full border border-[#cdb9aa]/70 bg-[#fbf8f3]/95 px-2 text-center font-['Cormorant_Garamond'] text-base text-[#3f302b] shadow-[0_8px_24px_rgba(63,48,43,0.14)] backdrop-blur-md transition-[opacity,transform] duration-300 ease-out sm:px-3 sm:text-lg ${isVisible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"}`}
    >
      <div className="flex items-center justify-center gap-0.5 sm:gap-1">
        <a href="#first-look" tabIndex={isVisible ? 0 : -1} onClick={flashLink} className="whitespace-nowrap rounded-full px-3 py-2 transition-colors duration-200 hover:bg-[#eee3d8] hover:text-[#8b6f61] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6f61]">
          Start
        </a>
        <a href="#info" tabIndex={isVisible ? 0 : -1} onClick={flashLink} className="whitespace-nowrap rounded-full px-3 py-2 transition-colors duration-200 hover:bg-[#eee3d8] hover:text-[#8b6f61] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6f61]">
          Information
        </a>
        <a href="#program" tabIndex={isVisible ? 0 : -1} onClick={flashLink} className="whitespace-nowrap rounded-full px-3 py-2 transition-colors duration-200 hover:bg-[#eee3d8] hover:text-[#8b6f61] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6f61]">
          Program
        </a>
        <a href="#osa" tabIndex={isVisible ? 0 : -1} onClick={flashLink} className="whitespace-nowrap rounded-full px-3 py-2 transition-colors duration-200 hover:bg-[#eee3d8] hover:text-[#8b6f61] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b6f61]">
          OSA
        </a>
      </div>
    </nav>
  );
}
