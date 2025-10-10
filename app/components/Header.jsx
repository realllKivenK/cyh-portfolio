//import { assets } from '@/public/assets/assets'
import Image from 'next/image'
import React from 'react'

const Header = () => {
    return (
        <div className='flex min-h-[100vh] items-center justify-center py-20'>
            <div className='w-full max-w-300 rounded-[2rem] bg-gradient-to-br from-pink-100 via-white to-teal-100 p-10 md:p-16 shadow-sm'>
                <div className='grid grid-cols-1 md:grid-cols-2 items-center gap-10'>
                    {/* Left Content */}
                    <div className='space-y-4'>
                        {/* Tags */}
                        <div className='flex flex-wrap gap-3'>
                            <span className="rounded-full bg-indigo-200 px-3 py-1 text-xs font-medium text-indigo-900">
                                #UX/UI Designer
                            </span>
                            <span className="rounded-full bg-teal-200 px-3 py-1 text-xs font-medium text-teal-900">
                                #BA
                            </span>
                            <span className='rounded-full bg-yellow-200 px-3 py-1 text-xs font-medium text-yellow-900'>
                                #FrontendDeveloper
                            </span>
                        </div>

                        {/* Name */}
                        <div className='text-3xl font-extrabold text-black md:text-4xl'>
                            CHUANYU HO
                        </div>

                        {/* Description */}
                        <p className='text-sm leading-relaxed text-black/80 max-w-md'>
                            As a Business Analyst (COOP) gave me hands-on experience with user needs, system logic,
                            and cross-functional collaboration.<br />For me, design, analyst, and development are more than tasks
                            <br />— they're ways to craft experiences that truly connect with users while supporting business success.
                        </p>

                        {/* Button */}
                        <div className='flex flex-col sm:flex-row items-center gap-4 mt-4'>
                            <a href="#contact" className='px-10 py-3 border rounded-full bg-black text-white flex items-center gap-2 hover:bg-indigo-500 transition-all duration-200 ease-out' >
                                <span className='relative z-10 flex items-center gap-2'>
                                    Contact Me <img src={'/assets/right-arrow-white.png'} alt='' className='w-4' />
                                </span>
                            </a>
                            <a href="/assets/public/Chuanyu_Resume_.pdf" 
                            //download 
                            target='_blank'
                            rel='noopener noreferrer'
                            className='px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2'>
                                My Resume<img src={'/assets/download-icon.png'} alt='' className='w-4' /></a>
                        </div>
                    </div>
                    {/* Right Content */}
                    <div className="flex justify-center">
                        <img src={'/assets/cyh-profile.png'} alt='' className='w-100' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header