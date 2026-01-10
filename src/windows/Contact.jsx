import React from "react";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import { WindowControls } from "#components";
import { Mail, Linkedin, Github } from "lucide-react"; // nice icons

const Contact = () => {
  return (
    <div className="flex flex-col h-full bg-white rounded-md shadow-md overflow-hidden">
      {/* Header */}
      <div
        id="window-header"
        className="flex items-center justify-between bg-gray-100 px-4 py-2 border-b border-gray-300"
      >
        <h2 className="text-lg font-semibold text-gray-800">Contact Me</h2>
        <WindowControls target="contact" />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col justify-center items-center gap-4 h-full overflow-y-auto">
        <p className="text-gray-700">
          Hey! I’m always excited to connect. Feel free to reach out via any of the methods below:
        </p>

        {/* Email */}
        <div className="flex items-center gap-3">
          <Mail size={20} className="text-blue-500" />
          <a
            href="mailto:ma2030g@hotmail.com"
            className="text-gray-800 font-medium hover:text-blue-500 transition-colors"
          >
            Mail
          </a>
        </div>

        {/* LinkedIn */}
        <div className="flex items-center gap-3">
          <Linkedin size={20} className="text-blue-700" />
          <a
            href="https://www.linkedin.com/in/mohamed-ayman-bb5594229/"
            target="_blank"
            className="text-gray-800 font-medium hover:text-blue-700 transition-colors"
          >
            linkedin
          </a>
        </div>

        {/* GitHub */}
        <div className="flex items-center gap-3">
          <Github size={20} className="text-gray-900" />
          <a
            href="https://github.com/MohamedAymamGamal"
            target="_blank"
            className="text-gray-800 font-medium hover:text-gray-900 transition-colors"
          >
            Github
          </a>
        </div>
       
      </div>
    </div>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
