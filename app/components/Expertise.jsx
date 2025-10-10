import React from 'react'
import Tool from './Tool.jsx'

const Expertise = () => {
    return (
        <div id='expertise' className=''>
            <h2 className='text-2xl md:text-3xl font-bold text-center mt-20'>MY EXPERTISE</h2>
            <div className='flex justify-center w-full'>
                <div id='expertise' className='grid grid-cols-5 grid-rows-2 gap-4 py-10 scroll-mt-20'>
                    {/* Card 1 */}
                    <div className='col-span-2 col-start-2'>
                        <div className='grid rounded-tl-[60px] rounded-bl-[60px] md:grid-cols-2 h-full'>
                            {/* left side */}
                            <img 
                                src={'/assets/ui-preview4.png'} alt=''
                                className='w-full h-auto '
                            />
                            {/* Right side */}
                            <div className='rounded-tr-[20px] rounded-br-[20px] bg-gray-900 text-white '>
                                <h3 className='font-semibold px-5 text-center mt-10'>🎨 Design Skills</h3>
                                <ul className='pl-10 space-y-1 text-gray-200 text-sm mt-8'>
                                    <li>• User Interface Design</li>
                                    <li>• User Experience Design</li>
                                    <li>• Design System & Style Guide</li>
                                    <li>• Website Design</li>
                                    <li>• Mobile Application Design</li>
                                    <li>• Prototyping</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    {/* Card 2 */}
                    <div className='row-span-2 col-start-4 rounded-[20px] bg-gray-900'>
                        <div className='h-full'>
                            <h3 className='font-semibold mb-3  px-5 text-center text-white mt-10'>💻 Tools</h3>
                            <div className='mt-2 grid grid-cols-3 px-5 gap-6 place-items-center flex-1 items-stretch'>
                                <Tool icon={'/assets/figma-icon.png'} name='Figma'/>
                                <Tool icon={'/assets/psd-icon.png'} name={'Adobe\nPhotoshop'}/>
                                <Tool icon={'/assets/ai-icon.png'} name={'Adobe\nIllustrator'}/>
                                <Tool icon={'/assets/msoffice-icon.png'} name={'Microsoft\nOffice'}/>
                                <Tool icon={'/assets/clickup-icon.png'} name='ClickUp'/>
                                <Tool icon={'/assets/draw-icon.png'} name='Draw.io'/>
                                <Tool icon={'/assets/vscode-icon.png'} name='VS Code'/>
                                <div className='px-5'>
                                    <ul className='text-white text-xs text-start'>
                                        <li>•ReactJS</li>
                                        <li>•NextJS</li>
                                        <li>- Basic</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Card 3 */}
                    <div className='col-start-2 row-start-2 rounded-[20px] bg-gray-900'>
                        <h3 className='text-base font-semibold mb-3 text-white text-center mt-10'>🤝 Soft Skills</h3>
                        <ul className='pl-10 space-y-1 text-gray-200 text-sm mt-8'>
                                    <li>• Collaboration / Teamwork</li>
                                    <li>• Communication</li>
                                    <li>• Time Management</li>
                                    <li>• Adaptability</li>
                                    <li>• Detail-oriented</li>
                        </ul>
                    </div>
                    {/* Card 4 */}
                    <div className='col-start-3 row-start-2 rounded-[20px] bg-gray-900'>
                        <h3 className='text-base font-semibold mb-3 text-white text-center mt-10'>🌐 Language</h3>
                        <ul className='pl-10 space-y-1 text-gray-200 text-sm mt-8'>
                                    <li>• Thai (Native)</li>
                                    <li>• Mandarin (Basic)</li>
                                    <li>• English (Basic)</li>
                        </ul>
                    </div>
                </div>   
            </div>
        </div>
        
    )
}

export default Expertise