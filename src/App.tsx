import { useEffect, useState } from "react";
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
  const [hasOpened, setHasOpened] = useState(false);
  const [isNavbarVisible, setIsNavbarVisible] = useState(false);

  useEffect(() => {
    if (!hasOpened) return;

    function updateNavbarVisibility() {
      const countdown = document.getElementById("countdown");
      if (!countdown) {
        setIsNavbarVisible(false);
        return;
      }

      const bounds = countdown.getBoundingClientRect();
      const countdownCenter = bounds.top + bounds.height / 2;
      setIsNavbarVisible(countdownCenter <= window.innerHeight / 2);
    }

    updateNavbarVisibility();
    window.addEventListener("scroll", updateNavbarVisibility, {
      passive: true,
    });
    window.addEventListener("resize", updateNavbarVisibility);

    return () => {
      window.removeEventListener("scroll", updateNavbarVisibility);
      window.removeEventListener("resize", updateNavbarVisibility);
    };
  }, [hasOpened]);

  return (
    <div className="relative min-h-screen w-full bg-[#f5efe8]">
      {!hasOpened ? (
        <Kuvert onOpened={() => setHasOpened(true)} />
      ) : (
        <div className="invitation-reveal">
          <FirstLook />
          <div className="relative inset-0 z-0">
            <div className="fixed inset-x-0 top-4 z-50">
              <Navbar isVisible={isNavbarVisible} />
            </div>
            <CountDown />
            <ImageOfUs />

            <InfoVigsel />
            <InfoMiddag />
            <Infoklädkod />
            <Program />
            <Osa />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
