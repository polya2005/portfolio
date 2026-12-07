import { Outlet } from "react-router-dom";
import NavBar from "./components/NavBar.tsx";

import "./index.css";
import Footer from "./components/Footer.tsx";

function App() {
  return (
    <div
      className="flex flex-col grow shrink p-4 md:p-6 bg-bg-secondary w-screen h-dvh overflow-y-auto space-y-2.5"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "20px 20px, 20px 20px",
      }}
    >
      <NavBar />
      <Outlet />
      <Footer />
    </div>
  );
}

export default App;
