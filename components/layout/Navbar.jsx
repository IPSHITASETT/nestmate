'use client'
import React, { useState} from 'react';
import { IoMenu } from "react-icons/io5";

function Navbar() {
    const [ IsOpen, setIsOpen ] = useState(false);

  return (
    <nav className='relative flex justify-between items-center'>

        <div>Logo</div>

        

        <div className = {`${IsOpen ? 'block': 'hidden'}  top-full md:justify-between md:flex border-4 w-full bg-white p-4 absolute md:static md:w-auto
          `}>
            <ul className=' flex flex-col md:flex-row md:items-center gap-4'>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
            </ul>

        </div>

        <div className= 'flex items-center gap-2 bg-blue-600'>
        <div className=''>Register</div>
        <button className='md:hidden' onClick={() => setIsOpen(!IsOpen)}>
            <IoMenu />
        </button>
        </div>
    </nav>
  );
}

export default Navbar;