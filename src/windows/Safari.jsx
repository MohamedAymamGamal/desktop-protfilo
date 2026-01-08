import React from 'react'
import windowWrapper from '#hoc/WindowWrapper.jsx';
import WindowControls from '#components/WindowControls.jsx';
import {ChevronLeft, ChevronRight, PanelLeft, SearchIcon, Share, ShieldHalf,ShareIcon, Plus, Copy} from 'lucide-react';
import { blogPosts } from '#constants';
const Safari = () => {
  return (
   <>
    <div
      id="window-header"
      className="flex items-center gap-3 px-3 "
    >
      {/* Window Controls */}
      <WindowControls target="safari" />

      {/* Sidebar / Menu */}
      <PanelLeft size={16} className="text-zinc-400 hover:text-white cursor-pointer" />

      {/* Navigation */}
      <div className="flex items-center gap-1 ml-2">
        <ChevronLeft size={16} className="icon-btn" />
        <ChevronRight size={16} className="icon-btn" />
      </div>

      {/* Address Bar */}
      <div className="flex-1 flex justify-center">
        <div className="flex items-center gap-2 w-full max-w-xl px-3 py-1.5
                        bg-zinc-500 rounded-full border border-zinc-100
                        focus-within:border-blue-500">
          <ShieldHalf size={14} className="text-zinc-400" />
          <input
            type="text"
            placeholder="Search or enter address"
            className="flex-1 bg-transparent outline-none text-sm text-white placeholder-zinc-400"
          />
          <SearchIcon size={14} className="text-zinc-400" />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <ShareIcon size={16} className="icon-btn" />
        <Plus size={16} className="icon-btn" />
        <Copy size={16} className="icon-btn" />
      </div>
    </div>
    <div className='blog '>
      <h1>My Developer Blog</h1>
      <div className='space-y-8'>
        {blogPosts.map(({id, image, title,data,link}) =>(
          <div key={id} className='blog-post'>
          <div className='col-span-2'>
            <img src={image} alt={title} />
          </div>

          <div className='content'>
            <p>{data}</p>
            <h3>{title}</h3>
            <a href={link} target="_blank" rel="noopener noreferrer">Read More</a>
          </div>
          </div>
        ) )}
      </div>
    </div>
  

   
   </>
  )
}
 const SafariWindow = windowWrapper(Safari,'safari');
export default SafariWindow 