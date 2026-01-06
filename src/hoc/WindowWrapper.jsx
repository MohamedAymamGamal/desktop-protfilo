import useWindowStore from "#store/window.js";
import { useGSAP } from "@gsap/react";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
const windowWrapper = (Component, windowKey) => {
  const Wrapped = (props) => {
    const { windows, focusWindow } = useWindowStore();
    const { isOpen, zIndex } = windows[windowKey];
    const ref = useRef(null);
   
   
    useGSAP(() => {
      const el = ref.current;
      if (!ref.current) return;
      el.style.display = "block";
    }, [isOpen]);


   useGSAP(() => {
      const el = ref.current;
      if (!el) return;
       const [instance] = Draggable.create(el,{onPress:() => 
        focusWindow(windowKey)
      });
      return () => instance.kill();
     
    }, []);


    useLayoutEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.style.display = isOpen ? "block" : "none";
      gsap.fromTo(
        el,
        { scale: isOpen ? 0.8 : 1, opacity: isOpen ? 0 : 1 },
        { scale: isOpen ? 1 : 0.8, opacity: isOpen ? 1 : 0, duration: 0.3 }
      );
    }, [isOpen]);
    return (
      <section id={windowKey} style={{ zIndex }} className="absolute" ref={ref}>
        <Component {...props} />
      </section>
    );
  };
  Wrapped.displayName = `WindowWrapper(${
    Component.displayName || Component.name || "Component"
  })`;
  return Wrapped;
};
export default windowWrapper;
