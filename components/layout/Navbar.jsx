'use client';

import React, {useState} from 'react';
import { IoMdMenu } from "react-icons/io";

export default function Navbar() { 
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return(
        <nav className='relative flex justify-between items-center'>
            <div>Logo</div>
            <button className='md:hidden' onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <IoMdMenu />
            </button>
            {isMenuOpen && (
                <div className={`${isMenuOpen ? 'block' : 'hidden'} md:block absolute top-full left-0 w-full bg-white p-4
          md:static md:w-auto md:p-0`}>
                    <ul className ='flex items-center gap-2 flex-col md:flex-row'>
                        <li>Home</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>
                </div>
            )}
        </nav>
    )
}