import { useRef } from "react";
import  gsap  from "gsap";
import { useGSAP } from "@gsap/react";

const FONT_WEIGHTS = {
  subtitle: { min: 100, max: 400, default: 100 },
  title: { min: 400, max: 900, default: 400 },
};
const renderText = (text, className, baseWeight = 400) => {
  return [...text].map((char, i) => (
    <span
      key={i}
      className={className}
      style={{
        fontVariationSettings: `"wght" ${baseWeight}`,
      }}
    > 
      {char === " " ? "\u00A0" : char}
    </span>
  ));
};

const stepUpTextHover = (container, type) => {
  if (!container) return () => {};
  const letters = container.querySelectorAll("span");
  const { min, max, default: base } = FONT_WEIGHTS[type];
  const aimateLetter = (letter, weight, duration = 0.25) => {
    return gsap.to(letter, {
      duration,
      ease: "power2.out",
      fontVariationSettings: `"wght" ${weight}`,
    });
  };
  const handleMouseMove = (e) => {
    const { left } = container.getBoundingClientRect();
    const mouseX = e.clientX - left;
    letters.forEach((letter) => {
      const { left: l, width: w } = letter.getBoundingClientRect();

      const distance = Math.abs(mouseX - (l - left + w / 2));
      const intensity = Math.exp(-(distance ** 2) / 2000);
      aimateLetter(letter, min + (max - min) * intensity);
    });
  };
  const handleMouseleave = () => {
    letters.forEach((letter) => {
      aimateLetter(letter, base, 0.3);
    });
  };
  container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseleave);
  return()=>{
    container.removeEventListener("mousemove", handleMouseMove);
    container.removeEventListener("mouseleave", handleMouseleave);
  }
};

const Welcome = () => {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useGSAP(() => {
       const titleCleanUp =  stepUpTextHover(titleRef.current, "title");
        const subtitleCleanUp = stepUpTextHover(subtitleRef.current, "subtitle");
        return () => {
           titleCleanUp();
           subtitleCleanUp();
        }
  }, []);
  return (
    <section id="welcome">
      <p ref={subtitleRef}>
        {renderText("hi, i'm mohamed", "text-3xl font-georama", 400)}
      </p>
      <h1 ref={titleRef} className="mt-7">
        {renderText("portfolio", "text-7xl font-georama", 400)}
      </h1>
      <div className="small-screen">
        <p>this protfolio is under construction for modile devices</p>
      </div>
    </section>
  );
};

export default Welcome;
