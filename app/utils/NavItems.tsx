import Link from 'next/link';
import React from 'react'

export const NavItemsData = [
    {
        name: "Home",
        url: "/",
    },
    {
        name: "Courses",
        url: "/courses",
    },
    {
        name: "About",
        url: "/about",
    },
    {
        name: "Policy",
        url: "/policy",
    },
    {
        name: "FAQ",
        url: "/faq",
    },
]

interface Props {
    activeItem: number;
    isMobile: boolean;
}

const NavItems: React.FC<Props> = ({ activeItem, isMobile }) => {
    return (
        <>
            {/* Desktop Navigation */}
            <div className='hidden md:flex items-center gap-8'>
                {NavItemsData.map((item, index) => (
                    <Link 
                        href={item.url} 
                        key={index}
                        className={`text-[16px] font-normal cursor-pointer transition-colors duration-300 ${
                            activeItem === index
                                ? "text-red-600 dark:text-[#37a39a] font-semibold" 
                                : "text-gray-700 dark:text-gray-300 hover:text-red-500 dark:hover:text-[#37a39a]"
                        }`}
                    >
                        {item.name}
                    </Link>
                ))}
            </div>
            
            {/* Mobile Navigation */}
            {isMobile && (
                <div className="md:hidden mt-5">
                    <div className="w-full text-center py-6 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                        {NavItemsData.map((item, index) => (
                            <Link
                                href={item.url} 
                                key={index}
                                className={`block py-4 text-[18px] font-normal cursor-pointer transition-colors duration-300 px-6 ${
                                    activeItem === index 
                                        ? "text-red-600 dark:text-[#37a39a] bg-gray-100 dark:bg-gray-800 font-semibold" 
                                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                                }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </>
    )
}

export default NavItems;