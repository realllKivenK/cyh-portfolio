'use client';
import React from 'react'
import { useState } from 'react'

const Contact = () => {
    const [result, setResult] = React.useState("");

const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);

    formData.append("access_key", "84d100df-0eef-42b3-8e60-a701221e7743");

    const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
    });

    const data = await response.json();

    if(data.success){
        setResult("Form Submitted Successfully");
        event.target.reset();
    }else{
        console.log("Error", data);
        setResult(data.message);
    }
};

    return (
        <div id='contact' className='mx-auto max-w-6xl px-6 py-40'>
            <div className='grid grid-cols-2 gap-10 md:grid-cols-2'>
                
                <div>
                    <h2 className='text-5xl font-black'>Let's Connect!</h2>
                    <p className='text-sm'>Open for opportunities and collaborations.</p>

                    <form className='mt-8 space-y-5' onSubmit={onSubmit}>
                        <div className='grid grid-cols-2 grid-rows-5 gap-4'>
                            <input
                                id='firstname'
                                type='firstname'
                                name='firstName'
                                placeholder='First Name'
                                className='col-span-1 h-14 w-full rounded-[8px] border border-gray-200 bg-white px-4 shadow-sm focus:border-indigo-400 focus:outline-none'
                            />
                            <input
                                id='lastname'
                                type='lastname'
                                name='lastName'
                                placeholder='Last Name'
                                className='col-span-1 h-14 w-full rounded-[8px] border border-gray-200 bg-white px-4 shadow-sm focus:border-indigo-400 focus:outline-none'
                            />
                            <input
                                name='email'
                                id='email'
                                type='email'
                                placeholder='Email'
                                className='col-span-2 h-14 w-full rounded-[8px] border border-gray-200 bg-white px-4 shadow-sm focus:border-indigo-400 focus:outline-none'
                            />
                            <textarea
                                id='message'
                                name='message'
                                placeholder='Message'
                                className='col-span-2 row-span-2 row-start-3 min-h-[150px] w-full rounded-[8px] border border-gray-200 bg-white px-4 shadow-sm focus:border-indigo-400 focus:outline-none resize-none'
                            />
                            <button 
                                id='submit'
                                type='submit'
                                className='col-span-2 h-14 w-full rounded-[8px] border border-gray-200 bg-indigo-400 px-4 shadow-sm hover:bg-indigo-950 text-white'>
                                Send Message 
                            </button>
                        </div>
                    </form>
                </div>
            
                <div className='relative h-[540px] overflow-hidden rounded-3xl'>
                    <img src={'/assets/chuanyu-pic2.jpg'} alt=""  className='' />
                    <div className='absolute inset-0 bg-black/10'>
                        <div className='absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/50 to-transparent'>
                            <ul className='absolute bottom-6 left-6 right-6 space-y-4 text-white'>


                            </ul>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact