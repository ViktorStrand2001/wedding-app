import Home from "./pages/home";
import Info from "./pages/Info";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="relative min-h-screen w-full bg-[#f5efe8]">
      <div className="relative inset-0 z-0">
        <Home />

        <div className="relative z-50 -mt-[104px] w-full sticky top-0">
          <Navbar />
        </div>

        <Info />
      </div>
    </div>
  );
}

export default App;
