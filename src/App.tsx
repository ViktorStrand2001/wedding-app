import ImageOfUs from "./pages/ImageOfUs";
import Info from "./pages/Info";
import Navbar from "./components/navbar";
import Kuvert from "./pages/Kuvert";
import FirstLook from "./pages/FirstLook";
import CountDown from "./pages/CountDown";

function App() {
  return (
    <div className="relative min-h-screen w-full bg-[#f5efe8]">
      <Kuvert />
      <FirstLook />
      <div className="z-50 -mt-26 w-full sticky top-0">
        <Navbar />
      </div>
      <div className="relative inset-0 z-0">
        <CountDown />
        <ImageOfUs />

        <Info />
      </div>
    </div>
  );
}

export default App;
