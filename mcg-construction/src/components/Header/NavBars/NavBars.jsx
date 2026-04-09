"use client"


import { useState } from "react";
import navItems from '@/components/navItems';
import Link from 'next/link';
import { FaBars, FaXmark } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";


const NavBars = () => {

  const [isMenuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!isMenuOpen);
  };

    // Mobile menus for mobile screen
    const MobileMenu = () => {  
      return (
        <div
          className={`md:hidden block
            bg-white text-black mt-10  ${
              isMenuOpen
                ? "z-120 fixed top-10 xs:top-16 left-0 right-0  py-2 px-8 border-t border-gray-200"
                : "hidden"
            }`}
        >
          <ul className="space-y-6 pb-8">
            {navItems.map(({ title, path }) => {
              return (
                <li key={path}>
                  <Link href={path} className="uppercase text-xs font-serif text-black/60"
                  onMouseDown={toggleMenu}
                  >{title}</Link>
                </li>
              );
            })}
          </ul>
        </div>
      );
    };
    
    


  return (
    <nav className='w-full bg-white'>
        <div className="wrapper">
        {/* navbar */}
            <div className="flex items-center justify-between  py-2">
                <Link href="/" className="flex items-center gap-2">
                    {/* <Md5G className="w-15 h-15 p-1 bg-amber-400 rounded-full" /> */}
                    <span className="leading-0">
                        <h2 className="">MCG General</h2> <br />
                        <span className="uppercase text-xs font-serif text-amber-400">Construction</span>
                    </span>
                </Link>
                <div className="flex items-center gap-2">
                    <ul 
                    className="hidden sm:flex gap-3 lg:gap-8 pr-4">
                    {navItems.map(({ title, path }) => {
                        return (
                        <li key={path}
                        >
                            <Link href={path}
                            className="uppercase text-xs font-serif text-black/60 ">{title}</Link>
                        </li>
                        );
                    })}
                    </ul>
                    <button className="hidden sm:block cursor-pointer">
                        <IoSearch className="w-5 h-5 text-black/60 " />
                    </button>
                </div>
                <div className="sm:hidden  flex items-center gap-4">
                    <button className="cursor-pointer">
                        <IoSearch className="w-5 h-5 text-black/60 " />
                    </button>
                    <button onMouseDown={toggleMenu} className="mr-2 cursor-pointer">
                    {!isMenuOpen ? (
                        <FaBars className="w-5 h-5 text-black/80" />
                    ) : (
                        <FaXmark className="w-5 h-5 text-black/80" />
                    )}
                    </button>
                </div>

            </div>
            </div>
            <MobileMenu />
    </nav>
  );
};


export default NavBars;
