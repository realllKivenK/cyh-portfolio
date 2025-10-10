
import React from 'react'
import { useRef } from 'react';

const Navbar = () => {

    const sideMenuRef = useRef();

    const openMenu = () => {
        sideMenuRef.current.style.transform = 'translateX(-16rem)';
    }
    const closeMenu = () => {
        sideMenuRef.current.style.transform = 'translateX(16rem)';
    }


    return (
        <>
        <div className='fixed top-0 right-0 w-11/12 -z-10 translate-y-[-50%]'>
            <img src={'/assets/header-bg-color.png'} alt='' className='w-full' />
            {/*<img src={'/assets/header-bg-color-3.png'} alt='' className='w-full' />*/}
            
        </div>
            <nav className='w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50'>
                <a href='#top'>
                    <img src={'/assets/klogo.png'} alt='' className='w-28 cursor-pointer mr-14'/>
                </a>
                <ul className='hidden md:flex item-center gap-6 lg:gap-8 rounded-full px-12 py-3 bg-white shadow-sm bg-opacity-50'>
                    <li><a className='font-Ovo' href='#top'>Home</a></li>
                    <li><a className='font-Ovo' href='#about'>About Me</a></li>
                    <li><a className='font-Ovo' href='#expertise'>Expertise</a></li>
                    <li><a className='font-Ovo' href='#work'>My Works</a></li>
                    <li><a className='font-Ovo' href='#contact'>Contact Me</a></li>
                </ul>
                <div className='flex items-center gap-4'>
                    <button>
                        <img src={'/assets/moon_icon.png'} alt='' className='w-6 cursor-pointer' />
                    </button>

                    <a href='#contact' className='hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 font-Ovo'>Contact <img src={'/assets/arrow-icon.png'} alt='' className='w-3' /></a>

                    <button className='block md:hidden ml-3 cursor-pointer' onClick={ openMenu }>
                        <img src={'/assets/menu-black.png'} alt='' className='w-6' />
                    </button>
                </div>

                {/* Mobile Menu */}
                <ul ref={ sideMenuRef } className='flex md:hidden flex-col gap-4 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-white trasition duration-500'>

                    <div className='absolute right-6 top-6' onClick={ closeMenu }>
                        <img src={'/assets/close-black.png'} alt='' className='w-5 cursor-pointer' />
                    </div>

                    <li><a className='font-Ovo' onClick={ closeMenu } href='#top'>Home</a></li>
                    <li><a className='font-Ovo' onClick={ closeMenu } href='#about'>About Me</a></li>
                    <li><a className='font-Ovo' onClick={ closeMenu } href='#expertise'>Expertise</a></li>
                    <li><a className='font-Ovo' onClick={ closeMenu } href='#work'>My Works</a></li>
                    <li><a className='font-Ovo' onClick={ closeMenu } href='#contact'>Contact Me</a></li>
                </ul>

            </nav>
        </>
        )
}

export default Navbar