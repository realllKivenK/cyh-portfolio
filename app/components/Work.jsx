import React, { useEffect, useState } from 'react'
//import Works from './Allmywork.jsx'
import Test from './Test.jsx'
import Card from './ProjectCard.jsx'
import Modal from './Modal.jsx'

const Work = () => {
    const projects = [
        {   
            imageCover: '/assets/public/kwork-1.png',
            imageSrc: '/assets/public/vitalpluse-ads.png',
            title: 'VitalPulse',
            subtitle: 'Check-up Report application' ,
            description: "🩺 A health check-up summary app that transforms paper or PDF report into clear, visual insights, and more info. Users can easily track signs, lab result, and medical data through an intuitive interface. Export summary in hospital format — simple, smart, and paperless.",
            badge: ['Figma', 'UX/UI Design', 'Health Care'],
            imageGallery: [
                '/assets/public/vp-1.png',
                '/assets/public/vp-2.png',
                '/assets/public/vp-3.png',
                '/assets/public/vp-4.png',
                '/assets/public/vp-5.png',
                '/assets/public/vp-6.png',
            ]
        },
        {
            imageCover: '/assets/public/kwork-2.png',
            imageSrc: '/assets/public/acc-ads.png',
            title: 'Travel and Expense',
            subtitle: 'Accountant Service',
            description: '🧾 An internal web application designed for managing employee travel requests and expense reimbursements. Developed during my Business Analyst internship to streamline approval workflows and financial processes. Helps organizations track, approve, and manage travel-related costs efficiently.',
            badge: ['Figma', 'UX/UI Design', 'Business Analyst'],
            imageGallery: [
                '/assets/public/acc-1.png',
                '/assets/public/acc-2.png',
                '/assets/public/acc-3.png',
                '/assets/public/acc-4.png',
            ]
        },
        {
            imageCover: '/assets/public/kwork-3.png',
            imageSrc: '/assets/public/letswash-ads.png',
            title: "Let's Wash",
            subtitle: 'Laundry real-time tracking',
            description: '💦 A real-time laundry tracking app that shows machine availability and remaining wash time. Users can reserve and pay for machines via QR scan and receive notifications when laundry is done. Designed for convenience — no more waiting, no more missed cycles.',
            badge: ['Figma', 'UX/UI Design', 'HCI'],
            imageGallery: [
                '/assets/public/lw-1.png',
                '/assets/public/lw-2.png',
                '/assets/public/lw-3.png',
                '/assets/public/lw-4.png',
                '/assets/public/lw-5.png',
            ]
        },
        {
            imageCover: '/assets/public/kwork-6.png',
            imageSrc: '/assets/public/port-ads.png',
            title: "Portfolio Website",
            subtitle: 'Showing my frontend development skill',
            description: '',
            badge: ['Frontend Development', 'Visual Studio Code', 'Next.JS', 'JavaScript'],
        },
        {
            imageCover: '/assets/public/kwork-9.png',
            imageSrc: '/assets/public/kwork-9.png',
            title: "My ArtWorks",
            subtitle: 'Showing my design skill',
            description: '',
            badge: ['Figma', 'Adobe Photoshop', 'Graphic Design'],
            imageGallery: [
                '/assets/public/travella.png',
                '/assets/public/fm-ads.png',
                '/assets/public/lastshot-thumbnail.png',
                '/assets/public/kivenk-thumbnail.png',
                '/assets/public/clove33.png',
                '/assets/public/image 22.png',
                '/assets/public/image 23.png',
                '/assets/public/image 24.png',
                '/assets/public/image 25.png',
                '/assets/public/image 26.png',
                '/assets/public/image 27.png',
            ]
        },
        {
            imageCover: '/assets/public/kwork-10.png',
            imageSrc: '/assets/public/kiv-ads.png',
            title: "Kiv's - Flower Shop",
            subtitle: 'Next Project',
            description: '💐 An upcoming e-commerce project for ordering flower bouquets online. Users can choose from pre-designed arrangements or customize their own for special occasions. A platform that makes gifting flowers more personal, creative, and heartfelt.',
            badge: ['Figma', 'UX/UI Design', 'e-Commerce', 'Flower Shop'],
        }
        /*
        { imageSrc: '/assets/public/kwork-2.png', title: 'Smart City', subtitle: 'Application for people' },
        { imageSrc: '/assets/public/kwork-8.png', title: 'UI Design Challenge', subtitle: 'Showing all my UI design' },
        { imageSrc: '/assets/public/kwork-6.png', title: 'Portfolio Website', subtitle: 'Showing all my hard work' },
        { imageSrc: "/assets/public/kwork-7.png", title: "Flower Shop - Kiv's", subtitle: 'Next Project' },
        { imageSrc: '/assets/public/kwork-9.png', title: 'My ArtWork', subtitle: '' },*/
    ]

    const [open, setOpen] = useState(false)
    const [selected, setSelected] = useState(null)

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        return () => (document.body.style.overflow = '')
    }, [open])

    const handleOpen = (p) => { setSelected(p); setOpen(true) }
    const handleClose = () => { setOpen(false); setSelected(null) }

    return (
        <div id='work' className='w-full px-[12%] py-10 scroll-mt-20'>
            <h2 className='text-center mb-2 text-2xl font-bold'>MY WORK</h2>
            <p className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>This is all my work</p>

            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 px-5 gap-8 place-items-center items-stretch">
                {projects.map((p) => (
                    <Card
                        key={p.title}
                        imageSrc={p.imageCover}
                        title={p.title}
                        subtitle={p.subtitle}
                        onOpen={() => handleOpen(p)}
                    />
                ))}
            </div>

            {/* Maodal Detail per project */}
            <Modal open={open} onClose={handleClose} className="glass-scroll">
                {selected && (
                    <div className='p-6 sm:p-8 '>
                        <div className="flex items-start justify-between gap-6">
                            <h2 className="text-xl sm:text-2xl font-bold">{selected.title}</h2>
                            <button
                                onClick={handleClose}
                                className="rounded-full px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200"
                            >
                                Close
                            </button>
                        </div>
                        <div className="mt-6 flex flex-wrap gap-3">
                            {(selected.badge ?? []).map((b) => (
                                <span
                                    key={b}
                                    className="text-xs px-3 py-1 rounded-full bg-gray-100 border border-gray-200"
                                >
                                    {b}
                                </span>
                            ))}
                        </div>
                        
                        {selected.subtitle ? <p className="mt-2 text-gray-600">{selected.subtitle}</p> : null}
                        
                        <div className='mt-6 rounded-3xl'>
                            <img
                                src={selected.imageSrc}
                                alt={selected.title}
                                className="block mx-auto rounded-xl object-contain w-full max-w-[900px] max-h-[60vh] sm:max-h-[70vh]"
                            />
                        </div>

                        {selected.description ? <p className='mt-2 text-black'>{selected.description}</p> : null}

                        <Gallery images={selected.imageGallery ?? []} title={selected.title} />

                        
                    </div>
                )}
            </Modal>
        
        </div>
    )



    /*return (
        <div id='work' className='w-full px-[12%] py-10 scroll-mt-20'>
            <h2 className='text-center mb-2 text-2xl font-bold'>MY WORKS</h2>
            <p className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
                This is all my works.
            </p>
            <div className='mt-2 grid grid-cols-4 px-5 gap-8 place-items-center items-stretch'>
                <Card 
                    imageSrc={'/assets/public/kwork-1.png'} 
                    title='VitalPulse'
                    subtitle='Check-up Report application'
                    
                />
                <Card 
                    imageSrc={'/assets/public/kwork-2.png'} 
                    title='Travel and Expense'
                    subtitle='Accountant Service'
                    
                />
                <Card 
                    imageSrc={'/assets/public/kwork-3.png'} 
                    title="Let's Wash"
                    subtitle='Laundry real-time tracking'
                    
                />
                <Card 
                    imageSrc={'/assets/public/kwork-2.png'} 
                    title='Smart City'
                    subtitle='Application for people'
                    
                />
                <Card 
                    imageSrc={'/assets/public/kwork-8.png'} 
                    title='UI Design Challenge'
                    subtitle='Showing all my UI design'
                    
                />
                <Card 
                    imageSrc={'/assets/public/kwork-6.png'} 
                    title='Portfolio Website'
                    subtitle='Showing all my hard work'
                    
                />
                <Card 
                    imageSrc={'/assets/public/kwork-7.png'} 
                    title="Flower Shop - Kiv's"
                    subtitle='Next Project'
                    
                />
                <Card 
                    imageSrc={'/assets/public/kwork-9.png'} 
                    title="My ArtWork"
                    subtitle=''
                />
            </div>
        </div>
    )*/
}

export default Work

const Gallery = ({ images = [], title = ''}) => {
    const [i, setI] = useState(0)
    const hasMany = images.length > 1

    useEffect(() => {
        // reset index when image list changes
        setI(0)
    }, [images.join('|')])

    if (!images.length) return null
    const prev = () => setI((p) => (p - 1 + images.length) % images.length)
    const next = () => setI((p) => (p + 1) % images.length)

    return (
        <div className='mt-6'>
        <div className='relative'>
            <img
            src={images[i]}
            alt={`${title} - ${i + 1}`}
            className="block mx-auto rounded-xl object-contain w-full max-w-[900px] max-h-[60vh] sm:max-h-[70vh]"
            />

            {hasMany && (
            <>
                <button
                onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 text-white px-3 py-2 hover:bg-black/80"
                aria-label="Previous image"
                >
                ‹
                </button>
                <button
                onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 text-white px-3 py-2 hover:bg-black/80"
                aria-label="Next image"
                >
                ›
                </button>

                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/40 text-white text-xs px-2 py-1 rounded-full">
                {i + 1} / {images.length}
                </div>
            </>
            )}
        </div>

        {hasMany && (
            <div className="mt-4 grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2">
            {images.map((src, idx) => (
                <button
                key={src + idx}
                onClick={() => setI(idx)}
                className={`rounded-lg overflow-hidden border ${i === idx ? 'border-black' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-black`}
                >
                <img src={src} alt={`${title} thumbnail ${idx + 1}`} className="h-16 w-full object-cover" />
                </button>
            ))}
            </div>
        )}
        </div>
    )
}