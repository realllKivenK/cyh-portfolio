import React from 'react'

const Youtube = () => {
    return (

        <div className='flex flex-col min-h-[20vh] items-center justify-center py-20'>
            <h2 className='text-center mb-2 text-2xl font-bold'>KivenK</h2>
            <p className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>My YouTube channel where I share my passion for gaming and music — featuring gameplay highlights, creative edits, and song covers.</p>
            <div className='flex flex-col md:flex-row items-center justify-center gap-10 flex-wrap'>
                <iframe
                    width="560" height="315" className='rounded-3xl mb-10 '
                    src="https://www.youtube.com/embed/RaaSaLrz37A?si=LoogXoAr9sDXRL10"
                    title="Supernatural" frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>
                </iframe>
                <iframe
                    width="560" height="315" className='rounded-3xl mb-10'
                    src="https://www.youtube.com/embed/YU_n37hyMKo?si=ttkQlQHSymh7TMUj"
                    title="WANTCHU" frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>
                </iframe>
                <iframe
                    width="560" height="315" className='rounded-3xl mb-10'
                    src="https://www.youtube.com/embed/j-SoDJ60-Ok?si=2Nwbmro576f3lxSV"
                    title="Perfect x I wanna know" frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>
                </iframe>
                <iframe
                    width="560" height="315" className='rounded-3xl mb-10'
                    src="https://www.youtube.com/embed/13cN6ZLGqSM?si=2chTJXNs0tY1Mk4E"
                    title="BangBangBang!" frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen>
                </iframe>
            </div>
            
        </div>
        
    )
}

export default Youtube;