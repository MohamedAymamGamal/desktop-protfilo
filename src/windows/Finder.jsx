import { WindowControls } from "#components";
import windowWrapper from "#hoc/WindowWrapper";
import { locations } from "#constants";
import { Search } from "lucide-react";
import React from "react";
import clsx from "clsx";
import useLocationStore from "#store/Location";
import useWindowStore from "#store/window";
const Finder = () => {
  const { activeLocation, setActiveLocation } = useLocationStore();
  const { openWindow } = useWindowStore();
  const openItem = (item) =>{
   if(item.fileType === "pdf"){
    return openWindow("resume");
   }
   if(item.kind === "folder"){
    return setActiveLocation(item);
   }
   if(["fig","url"].includes(item.fileType)&& item.href) {
    return window.open(item.href,"_blank");
   }
   openWindow(`${item.fileType}${item.id}`,item);
  }
  return (
    <>
      <div id="window-header">
        <WindowControls target="finder" />
        <Search size={16} />
      </div>
      <div className="bg-white flex h-full">
        <div className="sidebar">
          <div>
            <h3>Favoriters</h3>
            <ul>
              {Object.values(locations).map((item) => (
                <li
                  key={item.id}
                  onClick={() => setActiveLocation(item)}
                  className={clsx(
                    item.id === activeLocation.id ? "active" : "not-active"
                  )}
                >
                  <img src={item.icon} className="w-4" alt={item.name} />
                  <p className="text-sm font-medium truncate">{item.name}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>my Work 😊😊</h3>
            <ul>
              {locations.work.children.map((item) => (
                <li
                  key={item.id}
                  onClick={() => setActiveLocation(item)}
                  className={clsx(
                    item.id === activeLocation.id ? "active" : "not-active"
                  )}
                >
                  <img src={item.icon} className="w-4" />
                  <p className="text-sm font-medium truncate">{item.name}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="content">
          {activeLocation.children.map((item) => (
            <li
              key={item.id}
              className={item.position}
              onClick={() => openItem(item)}
            >
              <img src={item.icon} className="w-12 h-12 mb-2" alt={item.name} />
              <p className="text-sm font-medium truncate">{item.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
const FinderWindow = windowWrapper(Finder, "finder");
export default FinderWindow;
