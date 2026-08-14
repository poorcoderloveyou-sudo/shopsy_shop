import React, { useState } from 'react'
import logo from '../assets/images/logo.png'
import { IoMdSearch } from "react-icons/io";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import Darkmode from './Darkmode';
import { FaBars, FaTimes } from "react-icons/fa";
const Menu = [
    { name: "Home", link: "/" ,id : 1},
    { name: "Top Rated", link: "/products", id: 2 },
    { name: "Kids Wear", link: "/about", id: 3 },
    { name: "Mens wear", link: "/contact", id: 4 },
    { name: "Electronics", link: "/contact", id: 5 }
];
const DropdownMenu = [
    { name: "Home", link: "/" ,id : 1},
    { name: "Best Selling", link: "/#", id: 2 },
    { name: "Top Rated", link: "/#", id: 3 }
];
const Navbar = ({handleOrderPopup}) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className='shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40'>
        <div className='bg-primary/40 py-2  px-8 sm:px-0'>
            <div className='container flex justify-between items-center mx-auto' >
                <div>
                    <a href="#" className='flex items-center gap-2 font-bold text-2xl sm:text-3xl'>
                        <img src={logo} alt="logo" className='w-10' />
                        Shopsy
                    </a>
                </div>
                {/* search bar and order button */}
                <div className='flex justify-between items-center gap-4'>
                    <div className='group relative hidden sm:block'>
                        <input type="text" placeholder="Search" className='w-[200px] sm:w-[200px] group-hover:w-[300px] transition-all duration-300 rounded-full border border-gray-300 px-2 bg-white py-1 focus:outline-none focus:border-1 focus:border-primary' />
                        <IoMdSearch className='text-gray-500 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3'/>
                    </div>
                    <button onClick={() => handleOrderPopup()} className='bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1
                    px-4 rounded-full flex items-center gap-3 group cursor-pointer'>
                        <span className='group-hover:block hidden transition-all duration-200'>Order</span>
                        <FaCartShopping  className='text-xl text-white drop-shadow-sm'/>
                    </button>
                    <div>
                        <Darkmode />
                    </div>
                    {/* hamburger - mobile only */}
                    <button
                        onClick={() => setShowMenu(!showMenu)}
                        className='sm:hidden text-2xl cursor-pointer'
                        aria-label="Toggle menu"
                    >
                        {showMenu ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>
        </div>
        <div className='flex justify-center'>
            <ul className='sm:flex hidden items-center gap-4'>
                {
                    Menu.map((data) => (
                        <li key={data.id}>
                            <a href={data.link} className='inline-block px-4 hover:text-primary duration-200'>{data.name}</a>
                        </li>
                    ))
                }
                <li className='relative group'>
                    <a href="#" className='flex items-center gap-[2px] py-2'>
                        Trending
                        <span>
                            <FaCaretDown className='transition-all duration-200 group-hover:rotate-180'/>
                        </span>
                    </a>
                    <div className='absolute z-[999] hidden group-hover:block w-[150px] p-2 text-black bg-white'>
                        <ul>
                            {
                                DropdownMenu.map((data) =>(
                                    <li key={data.id}>
                                        <a href={data.link} className='inline-block w-full roounded-md p-2 hover:bg-primary'>
                                            {data.name}
                                        </a>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                </li>
            </ul>
        </div>

        {/* mobile menu - toggled by hamburger */}
        <div className={`sm:hidden overflow-hidden transition-all duration-300 ${showMenu ? 'max-h-96' : 'max-h-0'}`}>
            <ul className='flex flex-col items-center gap-2 py-4 bg-white dark:bg-gray-900'>
                {
                    Menu.map((data) => (
                        <li key={data.id}>
                            <a href={data.link} onClick={() => setShowMenu(false)} className='inline-block px-4 py-1 hover:text-primary duration-200'>{data.name}</a>
                        </li>
                    ))
                }
                <li className='relative group'>
                    <a href="#" className='flex items-center gap-[2px] py-1'>
                        Trending
                        <FaCaretDown />
                    </a>
                    <ul className='flex flex-col items-center'>
                        {
                            DropdownMenu.map((data) =>(
                                <li key={data.id}>
                                    <a href={data.link} onClick={() => setShowMenu(false)} className='inline-block w-full text-center p-2 hover:bg-primary/20 rounded-md'>
                                        {data.name}
                                    </a>
                                </li>
                            ))
                        }
                    </ul>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Navbar