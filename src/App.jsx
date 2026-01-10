import{ Navbar, Welcome, Dock } from "#components";
import "./index.css";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import {Terminal,Safari,Resume,Finder,Text,Contant }from "#windows";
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
      <Finder/>
      <Text/>
      <Contant/>
      {/* <ImageText/> */}
    </div>
  )
}

export default App
