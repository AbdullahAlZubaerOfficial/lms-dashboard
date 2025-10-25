'use client'
import React from 'react'
import { useState, useEffect } from 'react'
import { useTheme } from 'next-themes'
import { BiMoon, BiSun } from 'react-icons/bi'

export const ThemeSwitcher = () => {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme(); // Fixed: destructure from useTheme

    useEffect(() => setMounted(true), []);

    if(!mounted){ 
        return (
            <div className='flex items-center justify-center mx-4'>
                {/* Placeholder with same dimensions to prevent layout shift */}
                <div className="w-6 h-6" />
            </div>
        )
    }

    return (
        <div className='flex items-center justify-center mx-4'>
            {theme === "light" ? ( // Fixed: use === comparison instead of assignment
                <BiMoon
                    className='cursor-pointer'
                    fill='black'
                    size={25}
                    onClick={() => setTheme("dark")}
                />
            ) : (
                <BiSun
                    size={25}
                    className='cursor-pointer'
                    onClick={() => setTheme("light")}
                />
            )}
        </div>
    )
}