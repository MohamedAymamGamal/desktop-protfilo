import { useRef } from "react";
import { navLinks,navIcons,dockApps } from '#constants/index.js';
import { Tooltip } from 'react-tooltip';
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import useWindowStore from '#store/window.js';
const Dock = () => {
    const dockRef = useRef(null);
    const { openWindow, closeWindow, windows, focusWindow } = useWindowStore();
      useGSAP(() => {
        const dock = dockRef.current;
        if (!dock) return;
        const icons = dock.querySelectorAll(".dock-icon");
         const aimationIcons = (mouseX) => {
            const {left} = dock.getBoundingClientRect();
            icons.forEach((icon) => {
                const {left: iconLeft, width: iconWidth} = icon.getBoundingClientRect();
                const center = iconLeft -left + iconWidth / 2;
                const distance = Math.abs(mouseX - center);
                const intensity = Math.exp(-(distance * distance) / 500);
                gsap.to(icon, {
                  scale: 1 + intensity * 1.3,
                  duration: 0.3,
                  y: -intensity * 15,
                  ease: "power2.out",
                });
         }); 
        };
        const handleMouseMove = (e) => {
            const {left} = dock.getBoundingClientRect();
            aimationIcons(e.clientX - left);
        }
        const restIcons = () => {
            icons.forEach((icon) => {
                gsap.to(icon, {
                  scale: 1,
                  duration: 0.3,
                  y : 0,
                  ease: "power2.out",
                });
            });
        }
        dock.addEventListener("mousemove", handleMouseMove);
        dock.addEventListener("mouseleave", restIcons);
        return () => {
            dock.removeEventListener("mousemove", handleMouseMove);
            dock.removeEventListener("mouseleave", restIcons);
        };
    }, []);

       const toggleApp = (app) => {
        if(!app.canOpen) return ;
        const window = windows[app.id];
        if (window.isOpen) {
            closeWindow(app.id);
        } else {
            openWindow(app.id);
        }
        console.log(windows);
    }
  return (
   <section  id="dock">
    <div ref={dockRef} className='dock-container'>
        {dockApps.map(({id,name,icon, canOpen})=>(
            <div key={id} className="relative flex justify-center items-center">
                <button
                    type="button"
                    className="dock-icon"
                    aria-label={name}
                    data-tooltip-id="dock-tooltip"
                    data-tooltip-content={name}
                    data-tooltip-delay-show={150}
                    disabled={!canOpen}
                    onClick={() => toggleApp({id,canOpen})}
                >
                    <img src={`/images/${icon}`} 
                        alt={name} 
                        loading="lazy" 
                        className={canOpen ? 'cursor-pointer w-16 h-16' : 'opacity-80 '}
                    />

                </button>
            </div>
        ))}
        <Tooltip id="dock-tooltip" place="top" className="tooltip"/>
    </div>
   </section>
  )
}

export default Dock
