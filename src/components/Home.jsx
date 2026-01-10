import React, { use, useLayoutEffect, useRef } from "react";
import clsx from "clsx";
import { locations } from "#constants";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";
import useWindowStore from "#store/window.js";
import useLocationStore from "#store/Location.js";

const projects = locations.work?.children ?? []; // fixed typo

const Home = () => {
const {setActiveLocation} = useLocationStore();
  const {openWindow} = useWindowStore();

  const handeropen = (project) => {
    setActiveLocation(project);
    openWindow("finder");
  }
   

 useGSAP(()=> {
    Draggable.create(".folder")
 },[])
  

  return (
    <section
      id="home"
    
      
    >
      <ul className="relative w-full h-full">
        {projects.map((project) => (
          <li
            key={project.id}
            className={clsx(
              "group folder absolute flex flex-col items-center cursor-pointer select-none",
              project.windowPosition // make sure this has absolute positions: top-.. left-..
            )}
            onClick={()=> handeropen(project)}
          >
            <img
              src="/images/folder.png"
              alt={project.name}
              className="w-16 h-16 mb-1"
            />
            <p className="text-sm font-medium text-center">{project.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Home;
