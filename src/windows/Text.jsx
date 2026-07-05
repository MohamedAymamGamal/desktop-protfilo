import React from 'react';
import windowWrapper from '#hoc/WindowWrapper.jsx';
import useWindowStore from '#store/window.js';
import { WindowControls } from '#components';

const Text = () => {
  const { windows } = useWindowStore();

  
  // Access file data for this window
  const data = windows.txtfile?.data;

  // If nothing passed, don't render anything
  if (!data) return null;

  const { name, image, subtitle, description } = data;

  return (
    <>
      <div id="window-header">
        <WindowControls target="txtfile" />
      </div>

      <div className="p-4 bg-white h-full overflow-y-auto space-y-3">
        {/* Name */}
        <h1 className="text-xl font-semibold">{name}</h1>

        {/* Optional subtitle */}
        {subtitle && (
          <p className="text-gray-600 text-sm font-medium">{subtitle}</p>
        )}

        {/* Optional image */}
        {image && (
          <img
            src={image}
            alt={name}
            className="w-full rounded-lg my-2 pointer-events-none"
          />
        )}

        {/* Optional paragraphs */}
        {Array.isArray(description) &&
          description.map((p, idx) => (
            <p key={idx} className="leading-relaxed text-gray-800">
              {p}
            </p>
          ))}
      </div>
    </>
  );
};

// must pass key so wrapper injects windowKey prop
const TextWindow = windowWrapper(Text, 'txtfile');

export default TextWindow;
