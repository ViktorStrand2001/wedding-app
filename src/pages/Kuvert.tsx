import OpenButton from "../components/OpenButton";

export default function Kuvert() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-8 bg-[#f5efe8] p-6">
      <img
        src="/kuvert.png"
        alt="Kuvert"
        className="mx-auto max-h-[60vh] w-auto max-w-[80vw] object-contain"
      />

      <OpenButton id="first-look" />
    </div>
  );
}
