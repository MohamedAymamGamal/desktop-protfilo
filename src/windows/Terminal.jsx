import React from 'react'
import windowWrapper from '#hoc/WindowWrapper.jsx';
import WindowControls from '#components/WindowControls.jsx';
import { techStack } from '#constants';
import { Check,Flag } from 'lucide-react';
const Terminal = () => {
  return (
    <div>
      
      <div id='window-header'>
        <WindowControls target="terminal">windows controls</WindowControls>
        <h1>TechStack</h1>
      </div>
      <div className='techstack'>
            <p>
                <span className='font-bold'>linux</span>
                show tech stcak
            </p>
            <div className='label'>
                <span className='w-32'>Category</span>
                <p>Technologies</p>
            </div>
             <ul className='content'>
                {techStack .map(({category,items})=>(
                    <li key={category} className='mb-4 flex  items-center'>
                         <Check className='check' size={20}/>
                         <h3>{category}</h3>
                         <ul>
                            {items.map((item, i)=>(
                                <li key={ i} >{item}{i < items.length - 1 ? "," : ""}</li>
                            ))}
                         </ul>
                    </li>
                ))}
             </ul>
             <div className='footnote'>
                <p>
                    <Check size={20}> 5 of 5 loaded successfully </Check>

                </p>
                <p className="text-black">
                    <Flag size={20} fill="black"/>
                    Render time : 0.0032s
                </p>
             </div>
      </div>
    </div>
  )
}
const TerminalWindow = windowWrapper(Terminal,'terminal');

export default TerminalWindow
