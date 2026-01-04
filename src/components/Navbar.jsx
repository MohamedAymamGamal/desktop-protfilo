import React from 'react'
// import { navLinks } from '../constants'
import { navLinks,navIcons } from '#constants';

const Navbar = () => {
 function startClock() {
  setInterval(() => {
    const now = new Date();

    const time = new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).format(now);

    document.getElementById('clock').textContent = time;
  }, 1000);
}

startClock();
  return (
    <nav>
      <div>
        <img src="images/logo.svg" className=' w-7 h-7' alt="logo" />
        <p className='font-bold text-xl'>protfilo</p>
        {navLinks.map((item) => (
            <ul
                key={item.id}
                className="text-gray-100 hover:text-blue-500"
            >
                {item.name}
            </ul>
        ))}
      </div>
      <div>
        <ul>
          {navIcons.map(({id, img}) => (
            <li key={id} className=' cursor-pointer'>
              <img src={img} alt="icon"  className="w-5 h-5 icon-hover" />
            </li>
          ))}
        </ul>

        <time id="clock"></time>
      </div>

    </nav>
  )
}

export default Navbar
