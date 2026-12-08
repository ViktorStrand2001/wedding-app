export default function home() {
  return (
    <div>
      <div
        id="ImageOfUs"
        className="wedding-photo relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#f5efe8]"
      >
        <img
          src="/image.jpg"
          alt="Wedding"
          className="mx-auto h-full w-auto max-w-full object-contain object-center"
        />
      </div>
    </div>
  );
}
