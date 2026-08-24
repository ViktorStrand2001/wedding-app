export default function Navbar() {
  return (
    <nav className="flex h-26 w-full items-center justify-center bg-[#f5efe8]/95 px-6 text-center font-['Cormorant_Garamond'] text-lg text-[#3f302b] shadow-[0_4px_20px_rgba(63,48,43,0.12)] backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-3">
        <a href="#start" className="transition-opacity hover:opacity-60">
          Start
        </a>
        <a href="#information" className="transition-opacity hover:opacity-60">
          Information
        </a>
        <a href="#platsen" className="transition-opacity hover:opacity-60">
          Platsen
        </a>
        <a href="#program" className="transition-opacity hover:opacity-60">
          Program
        </a>
        <a href="#osa" className="transition-opacity hover:opacity-60">
          OSA
        </a>
      </div>
    </nav>
  );
}
