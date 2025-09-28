import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Timeline from "./Timeline";
import { useState } from "react";
import Masonry from "./Masonry";

function App() {
  const [textDirection, setTextDirection] = useState("rtl");
  const [view, setView] = useState("timeline");
  return (
    <div className="main">
      <Button onClick={() => view === "masonry" ? setView("timeline") : setView("masonry")}>Switch to {view === "masonry" ? "Timeline": "Masonry"}</Button>
      <Button onClick={() => textDirection === "rtl" ? setTextDirection("ltr") : setTextDirection("rtl")}>Switch to {textDirection === "rtl" ? "left-to-right" : "right-to-left"} view</Button>
      {view === "masonry"? <Masonry /> : <Timeline textDirection={textDirection} setTextDirection={setTextDirection}/>}
    </div>
  );
}

export default App;
