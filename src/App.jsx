import{ Navbar, Welcome, Dock } from "#components";
import "./index.css";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import {Terminal}from "#windows";
gsap.registerPlugin(Draggable);
const App = () => {
  return (
    <div>
      <Navbar />
      <Welcome />
      <Dock />
      <Terminal />
    </div>
  )
}

export default App
