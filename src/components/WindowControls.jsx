import React from 'react'
import useWindowStore from '#store/window.js';
import { CircleX,Minimize ,Maximize} from 'lucide-react';
const WindowControls = ({target}) => {
    const {closeWindow} = useWindowStore();
  return (
    <div id="window-controls">
        <div className=' ' onClick={()=> closeWindow(target)}> <CircleX className='text-red-500 cursor-pointer' size={18} /></div>
        <div className=' ' onClick={()=> closeWindow(target)}> <Maximize className='text-black cursor-pointer' size={18} /></div>
        <div className=' ' onClick={()=> closeWindow(target)}> <Minimize className='text-shadow-blue-500 cursor-pointer' size={18} /></div>
    </div>
  )
}

export default WindowControls
