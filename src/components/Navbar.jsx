import React, { useEffect } from "react";
import { navLinks, navIcons } from "#constants";
import useWindowStore from "#store/window.js";

const Navbar = () => {
  const { openWindow } = useWindowStore();

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const time = new Intl.DateTimeFormat("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now);

      const clockEl = document.getElementById("clock");
      if (clockEl) clockEl.textContent = time;
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <nav>
      <div>
        <img src="images/logo.svg" className="w-7 h-7" alt="logo" />
        <p className="font-bold text-xl">portfolio</p>

        <ul>
          {navLinks.map(({ id, name, type }) => (
            <li
              key={id}
              className="text-gray-100 hover:text-blue-500 cursor-pointer"
              onClick={() => openWindow(type)}
            >
              {name}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <ul>
          {navIcons.map(({ id, img }) => (
            <li key={id} className="cursor-pointer">
              <img src={img} alt="icon" className="w-5 h-5 icon-hover" />
            </li>
          ))}
        </ul>
        <time id="clock"></time>
      </div>
    </nav>
  );
};

export default Navbar;
