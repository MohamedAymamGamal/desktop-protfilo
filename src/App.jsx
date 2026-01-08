import{ Navbar, Welcome, Dock } from "#components";
import "./index.css";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import {Terminal,Safari,Resume }from "#windows";
gsap.registerPlugin(Draggable);
const App = () => {
  return (
    <div>
      <Navbar />
      <Welcome />
      <Dock />
      <Terminal />
      <Safari />
      <Resume/>
    </div>
  )
}

export default App
