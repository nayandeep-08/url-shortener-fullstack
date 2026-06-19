import "./App.css";
import { BrowserRouter as Router } from "react-router-dom";
import { getApps } from "./utils/helper";
import { useEffect } from "react";

function App() {
  const CurrentApp = getApps();

  useEffect(() => {
    fetch("https://url-shortener-sb-isxg.onrender.com")
      .catch(() => {});
  }, []);

  return (
    <Router>
      <div
        className="
        min-h-screen
        bg-[#030712]
        bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.15),transparent_35%)]
        "
      >
        <CurrentApp />
      </div>
    </Router>
  );
}

export default App;