import { useEffect, useState } from "react";

export default function FirstLook() {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    function hideCueAfterScroll() {
      if (window.scrollY > 10) {
        setHasScrolled(true);
      }
    }

    hideCueAfterScroll();
    window.addEventListener("scroll", hideCueAfterScroll, { passive: true });

    return () => window.removeEventListener("scroll", hideCueAfterScroll);
  }, []);

  return (
    <div
      id="first-look"
      className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#f5efe8]"
    >
      <img
        src="/IMG_inbjudan9.png"
        alt="bild"
        className="first-look-image mx-auto h-full w-auto max-w-full object-contain object-center"
      />
      <a
        href="#countdown"
        aria-label="Skrolla ner till nedräkningen"
        aria-hidden={hasScrolled}
        tabIndex={hasScrolled ? -1 : 0}
        className={`scroll-cue absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 rounded-full border border-[#cdb9aa]/70 bg-[#fbf8f3]/90 px-5 py-2 font-['Cormorant_Garamond'] text-sm text-[#3f302b] shadow-[0_4px_16px_rgba(63,48,43,0.12)] backdrop-blur-sm transition-[opacity,background-color] duration-200 hover:bg-white ${hasScrolled ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        <span>Skrolla ner</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5"
        >
          <path
            d="m6 9 6 6 6-6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.7"
          />
        </svg>
      </a>
    </div>
  );
}
