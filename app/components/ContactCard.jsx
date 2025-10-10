'use client';
import React from 'react'

const ContactCard = () => {
    return (
        <div className='relative w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0b111b] shadow-[0_30px_70px_rgba(2,6,23,.35)]'>
            <div
                className='absolute inset-0'
                style={{
                    background:
                    "radial-gradient(1000px 500px at 15% -10%, rgba(121,162,255,.35), transparent 50%), radial-gradient(700px 400px at 90% 15%, rgba(71,85,105,.55), transparent 60%), linear-gradient(90deg,#0f172a 0%, #0b1220 45%, #0b1220 55%, #0a101a 100%)",
        }}
            >
            
            </div>
            <div
                aria-hidden
                className='asolute inset-0 opacity-[0.07] mix-blend-overlay'
                style={{
                    
                }}
            >

            </div>
        </div>
    )
}

export default ContactCard