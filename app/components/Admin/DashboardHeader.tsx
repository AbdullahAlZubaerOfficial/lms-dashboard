"use client"
import { ThemeSwitcher } from '@/app/utils/ThemeSwitcher'
import React, { FC, useState, useEffect, useRef } from 'react'
import { IoMdNotificationsOutline } from 'react-icons/io'

interface Props {
    
}

const DashboardHeader: FC<Props> = () => {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className='w-full flex items-center justify-end p-4 md:p-6 fixed top-0 right-0 z-50 bg-transparent' >
            <ThemeSwitcher/>
            <div 
                className='relative cursor-pointer m-2' 
                onClick={() => setOpen(!open)}
                ref={dropdownRef}
            >
                <IoMdNotificationsOutline className="text-2xl cursor-pointer dark:text-white text-black" />
                <span className='absolute -top-2 -right-2 bg-[#3ccba0] rounded-full w-5 h-5 text-xs flex items-center justify-center text-white' >
                    3
                </span>

                {/* Notification Dropdown */}
                {open && (
                    <div className='fixed sm:absolute top-16 right-2 sm:right-4 w-[calc(100vw-1rem)] sm:w-80 md:w-96 max-w-sm max-h-[70vh] dark:bg-[#111c43] bg-white shadow-xl rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden z-50'>
                        <h5 className='text-center text-lg sm:text-xl font-Poppins text-black dark:text-white p-3 border-b border-gray-200 dark:border-gray-700'>
                            Notifications
                        </h5>
                        
                        <div className='overflow-y-auto max-h-[60vh]'>
                            {/* Notification Item 1 */}
                            <div className='dark:bg-[#2d3a4ea1] bg-[#00000008] border-b dark:border-b-[#ffffff47] border-b-[#0000000f] hover:bg-gray-50 dark:hover:bg-[#2d3a4e] transition-colors'>
                                <div className='w-full flex items-center justify-between p-3'>
                                    <p className='text-black dark:text-white text-sm font-medium'> 
                                        New Question Received
                                    </p>
                                    <button className='text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 text-xs font-medium transition-colors'>
                                        Mark as read
                                    </button>
                                </div>
                                <p className='px-3 text-black dark:text-white text-sm leading-relaxed'>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid dignissimos perspiciatis sint molestias quas.
                                </p>
                                <p className='p-3 text-gray-500 dark:text-gray-400 text-xs'>
                                    5 days ago
                                </p>
                            </div>

                            {/* Notification Item 2 */}
                            <div className='dark:bg-[#2d3a4ea1] bg-[#00000008] border-b dark:border-b-[#ffffff47] border-b-[#0000000f] hover:bg-gray-50 dark:hover:bg-[#2d3a4e] transition-colors'>
                                <div className='w-full flex items-center justify-between p-3'>
                                    <p className='text-black dark:text-white text-sm font-medium'> 
                                        New Question Received
                                    </p>
                                    <button className='text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 text-xs font-medium transition-colors'>
                                        Mark as read
                                    </button>
                                </div>
                                <p className='px-3 text-black dark:text-white text-sm leading-relaxed'>
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid dignissimos perspiciatis sint molestias quas.
                                </p>
                                <p className='p-3 text-gray-500 dark:text-gray-400 text-xs'>
                                    5 days ago
                                </p>
                            </div>

                            {/* Notification Item 3 */}
                            <div className='dark:bg-[#2d3a4ea1] bg-[#00000008] hover:bg-gray-50 dark:hover:bg-[#2d3a4e] transition-colors'>
                                <div className='w-full flex items-center justify-between p-3'>
                                    <p className='text-black dark:text-white text-sm font-medium'> 
                                        System Update
                                    </p>
                                    <button className='text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 text-xs font-medium transition-colors'>
                                        Mark as read
                                    </button>
                                </div>
                                <p className='px-3 text-black dark:text-white text-sm leading-relaxed'>
                                    New features have been added to improve your experience.
                                </p>
                                <p className='p-3 text-gray-500 dark:text-gray-400 text-xs'>
                                    1 week ago
                                </p>
                            </div>
                        </div>

                        {/* View All Notifications */}
                        <div className='p-3 border-t border-gray-200 dark:border-gray-700'>
                            <button className='w-full text-center text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 text-sm font-medium transition-colors'>
                                View All Notifications
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default DashboardHeader