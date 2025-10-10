'use client';
import React from 'react';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { FaGraduationCap, FaBriefcase } from 'react-icons/fa';

const About = () => {
    return (
        <div id='about' className="px-4 py-6">
            <div id='about-me' className='max-w-3xl mx-auto'>
                <h2 className='text-2xl font-bold '>ABOUT ME</h2>
                <p className='mt-4'>
                    Chuanyu who have a passionate about UX/UI design, Business Analysis, and Frontend Development.
                    <br />My cooperative education as a Business Analyst gave me hands-on experience with user needs, system logic, and cross-functional collaboration. For me, design, analysis, and development
                    are more than tasks
                    <br />— they're ways to craft experiences that truly connect with users while supporting business success.
                </p>
                <div className='flex items-center gap-4'>
                    <div className='w-15 py-5'>
                        <img src={'/assets/profile-img2.png'} alt='' className=''/>
                    </div>
                    <p className=''>
                        <span className='block text-base font-medium'>Chuanyu Ho</span>
                        <span className='block text-sm text-gray-600'>UI Designr • Business Analyst • Frontend Developer</span>
                    </p>
                    
                </div>
                
            </div>
        <h2 className="text-center text-2xl font-bold mb-8 mt-30">EDUCATION</h2>

        <VerticalTimeline lineColor="#8286FF">
            <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ 
                background: 'white',
                color: '#000',
                borderRadius: '20px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            }}
            date="Jun 2024 – Dec 2024"
            iconStyle={{ background: '#14b8a6', color: '#fff' }}
            icon={<FaBriefcase />}
            >
            <h3 className="font-semibold mt-2">Cooperative Education</h3>
            <h4 className="text-sm text-gray-600">Business Analyst</h4>
            <ul className="list-disc list-inside text-sm mt-2">
                <li>Gathered and analyzed user requirements</li>
                <li>Designed workflow, User Interface, and Design System</li>
                <li>Prepared and Maintained project documentation</li>
                <li>Conducted system testing and UAT</li>
                <li>Coordinated and Collaborated with cross-functional team</li>
                <li>[Extra] Creating marketing materials for the DigiTech 2024</li>
            </ul>
            </VerticalTimelineElement>

            <VerticalTimelineElement
            className="vertical-timeline-element--education"
            contentStyle={{ 
                background: 'white',
                color: '#000',
                borderRadius: '20px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            }}
            
            date="2021 – 2024"
            iconStyle={{ background: '#8286FF', color: '#fff' }}
            icon={<FaGraduationCap />}
            >
            <h3 className="vertical-timeline-element-title font-semibold mt-2">Bachelor of Science</h3>
            <h4 className="vertical-timeline-element-subtitle text-sm">Thammasat University</h4>
            <p>Science and Technology • Computer Science (3.43)</p>
            </VerticalTimelineElement>

            

            <VerticalTimelineElement
            className="vertical-timeline-element--education"
            contentStyle={{ 
                background: 'white',
                color: '#000',
                borderRadius: '20px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            }}
            date="2025 – Present"
            iconStyle={{ background: '#8286FF', color: '#fff' }}
            icon={<FaGraduationCap />}
            >
            <h3 className="font-semibold mt-2">Master of Business Administration</h3>
            <h4 className="text-sm">Ramkhamhaeng University</h4>
            <p>Logistics and Supply Chain Management</p>
            </VerticalTimelineElement>
        </VerticalTimeline>
        </div>
    );
};

export default About;