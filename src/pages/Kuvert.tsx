import { useState } from "react";
import OpenButton from "../components/OpenButton";

type KuvertProps = {
  onOpened: () => void;
};

export default function Kuvert({ onOpened }: KuvertProps) {
  const [isOpening, setIsOpening] = useState(false);

  function handleOpen() {
    if (isOpening) return;

    setIsOpening(true);
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.setTimeout(onOpened, prefersReducedMotion ? 0 : 1200);
  }

  return (
    <div className="envelope-screen flex h-screen w-full flex-col items-center justify-center gap-8 overflow-hidden bg-[#f5efe8] p-6">
      <img
        src="/kuvert.png"
        alt="Kuvert"
        className={`envelope-image mx-auto max-h-[60vh] w-auto max-w-[80vw] object-contain${isOpening ? " is-opening" : ""}`}
      />

      <OpenButton isOpening={isOpening} onClick={handleOpen} />
    </div>
  );
}
