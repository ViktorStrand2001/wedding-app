import Home from "./pages/Home";
import Info from "./pages/Info";
import Navbar from "./components/Navbar";
import Kuvert from "./pages/Kuvert";
import FirstLook from "./pages/FirstLook";

function App() {
  return (
    <div className="relative min-h-screen w-full bg-[#f5efe8]">
      <Kuvert />
      <FirstLook />
      <div className="relative inset-0 z-0">
        <Home />

        <div className="z-50 -mt-26 w-full sticky top-0">
          <Navbar />
        </div>

        <Info />
      </div>
    </div>
  );
}

export default App;
