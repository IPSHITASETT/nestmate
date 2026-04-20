'use client'
import React, { useState } from 'react';
import Image from 'next/image';
import { IoMenu } from "react-icons/io5";

function Navbar() {
  const [IsOpen, setIsOpen] = useState(false);

  return (
    <div className='w-full md:max-w-6xl md:mx-auto'>


      <nav className='relative flex justify-between items-center bg-white shadow-2xl rounded-lg md:mt-4 z-50 top-0 p-2'>

        <Image
          src="/logo.png"
          alt="Logo"
          width={120}
          height={40}
          className="object-cover -rotate-8"
        />

        <div className={`${IsOpen ? 'block' : 'hidden'}  top-full md:justify-between md:flex w-full p-4 absolute md:static md:w-auto bg-white md:bg-white
          `}>
          <ul className=' flex flex-col md:flex-row md:items-center gap-8 font-semibold text-md cursor-pointer'>
            <li className="transition-all duration-200 hover:text-blue-600 hover:scale-105">Home</li>
            <li className="transition-all duration-200 hover:text-blue-600 hover:scale-105">Properties</li>
            <li className="transition-all duration-200 hover:text-blue-600 hover:scale-105">How it Works</li>
            <li className="transition-all duration-200 hover:text-blue-600 hover:scale-105">About Us</li>
          </ul>

        </div>

        <div className='flex items-center gap-2 '>
          <button className='cursor-pointer bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-md mr-3'>Login</button>
          <button className='md:hidden' onClick={() => setIsOpen(!IsOpen)}>
            <IoMenu size={28}/>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;