import { useState } from "react";

type OpenButtonProps = {
  id: string;
};

export default function OpenButton({ id }: OpenButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <a
      href={`#${id}`}
      onClick={() => setIsOpen(true)}
      aria-expanded={isOpen}
      className="rounded-full bg-[#3f302b] px-8 py-3 font-['Cormorant_Garamond'] text-lg text-white transition hover:bg-[#59433b] focus:outline-none focus:ring-2 focus:ring-[#3f302b] focus:ring-offset-2"
    >
      {isOpen ? "Öppnar..." : "Klicka för att öppna"}
    </a>
  );
}
