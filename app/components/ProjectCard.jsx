'use client';
import Link from "next/link";
import React from "react";

const ProjectCard = ({
    imageSrc,
    title = '',
    subtitle = '',
    className = '',
    onOpen,
    href = '#',
    arrowIcon = '/assets/send-icon.png',
    goal = ''
}) => {
    return (
        <div className={`relative rounded-2xl overflow-hidden flex flex-col shadow-xl items-center ${className ?? ''}`}>
            <img
                src={imageSrc}
                alt={title}
                className='w-full'
            />
            
            <div className="absolute left-4 right-4 bottom-4 z-10">
                <div className="bg-white rounded-2xl shadow-xl p-5 flex items-center justify-between">
                    <div>
                        {goal ? <p className="text-gray-500 text-xs">{goal}</p> : null}
                        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                        <p className="text-gray-500 text-sm">{subtitle}</p>
                    </div>

                    <button
                        type='button'
                        onClick={onOpen}
                        aria-label={`Open ${title}`}
                        className="relative z-10 shrink-0 w-12 h-12 rounded-full bg-white border border-gray-200 grid place-items-center hover:shadow-md transition"

                    >
                        <img src={arrowIcon} alt="" className="w-6 h-6 object-contain" />
                    </button>
                </div>

            </div>
        </div>
    )
}

export default ProjectCard;