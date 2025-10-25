import React, { Dispatch, SetStateAction } from 'react'
import { FiSearch, FiUsers, FiPlay } from 'react-icons/fi'

interface Props {
    open: boolean;
    setOpen: Dispatch<SetStateAction<boolean>>;
    activeItem: number;
}

const Hero = (props: Props) => {
    const { open, setOpen, activeItem } = props;
    
    return (
         <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-blue-900 flex items-center justify-center px-4 py-12">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-8 text-center lg:text-left">
                    {/* Main Heading */}
                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                            Improve Your Online{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                                Learning Experience
                            </span>{' '}
                            Better Instantly
                        </h1>
                        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
                            We have 40k+ Online courses & 500K+ Online registered student. 
                            Find your desired Courses from them.
                        </p>
                    </div>

                    {/* Search Bar */}
                    <div className="relative max-w-2xl">
                        <div className="flex shadow-lg rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 overflow-hidden">
                            <input
                                type="text"
                                placeholder="Search Courses..."
                                className="w-full px-6 py-4 text-gray-700 dark:text-white bg-transparent border-none focus:outline-none focus:ring-0"
                            />
                            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center gap-2">
                                <FiSearch className="text-xl" />
                                <span className="hidden sm:inline">Search</span>
                            </button>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-col sm:flex-row items-center gap-8 pt-4">
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map((item) => (
                                    <div
                                        key={item}
                                        className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-2 border-white dark:border-gray-800"
                                    />
                                ))}
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    900K+ People already trusted us
                                </p>
                            </div>
                        </div>
                        <button className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors group">
                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors">
                                <FiPlay className="text-xl ml-1" />
                            </div>
                            <span className="font-semibold">View Courses</span>
                        </button>
                    </div>
                </div>

                {/* Right Content - Illustration */}
                <div className="relative">
                    <div className="relative z-10">
                        {/* Main Illustration Container */}
                        <div className="bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-blue-900 rounded-3xl p-8 shadow-2xl">
                            <div className="grid grid-cols-2 gap-4">
                                {/* Course Cards */}
                                {[
                                    { title: "Web Development", students: "125K", color: "from-blue-500 to-cyan-500" },
                                    { title: "Data Science", students: "89K", color: "from-purple-500 to-pink-500" },
                                    { title: "UI/UX Design", students: "67K", color: "from-green-500 to-teal-500" },
                                    { title: "Marketing", students: "92K", color: "from-orange-500 to-red-500" }
                                ].map((course, index) => (
                                    <div
                                        key={index}
                                        className="bg-white dark:bg-gray-700 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                                    >
                                        <div className={`w-10 h-2 rounded-full bg-gradient-to-r ${course.color} mb-3`}></div>
                                        <h3 className="font-semibold text-gray-800 dark:text-white text-sm mb-1">
                                            {course.title}
                                        </h3>
                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                            {course.students} students
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Floating Stats */}
                            <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-gray-900 dark:text-white">40K+</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">Courses</div>
                                </div>
                            </div>

                            <div className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-gray-900 dark:text-white">500K+</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400">Students</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Background Decorative Elements */}
                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-200 dark:bg-blue-800 rounded-full blur-xl opacity-50"></div>
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-200 dark:bg-purple-800 rounded-full blur-xl opacity-50"></div>
                </div>
            </div>
        </div>
    )
}

export default Hero