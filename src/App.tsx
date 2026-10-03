import ImageOfUs from "./pages/ImageOfUs";
import InfoVigsel from "./pages/InfoVigsel";
import Navbar from "./components/navbar";
import Kuvert from "./pages/Kuvert";
import FirstLook from "./pages/FirstLook";
import InfoMiddag from "./pages/InfoMiddag";
import CountDown from "./pages/CountDown";
import Program from "./pages/Program";
import Infoklädkod from "./pages/Infoklädkod";
import Osa from "./pages/Osa";

function App() {
  return (
    <div className="relative min-h-screen w-full bg-[#f5efe8]">
      <Kuvert />
      <FirstLook />
      <div className="sticky top-0 z-50 -mt-20 w-full">
        <Navbar />
      </div>
      <div className="relative inset-0 z-0">
        <CountDown />
        <ImageOfUs />

        <InfoVigsel />
        <InfoMiddag />
        <Infoklädkod/>
        <Program />
        <Osa />
      </div>
    </div>
  );
}

export default App;
