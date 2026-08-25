import OpenButton from "../components/OpenButton";

export default function Kuvert() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-[#f5efe8]">
      <div>
        <img
          src="/kuvert.png"
          alt="Kuvert"
          className="max-h-[60vh] w-auto max-w-[80vw] object-contain"
        />
      </div>
      <OpenButton id="first-look" />
    </div>
  );
}
