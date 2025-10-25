"use client";
import React from 'react'
import DashboardHeader from "./DashboardHeader"

interface Props {
    
}

const DashboardHero = (props: Props) => {
    return (
        <div className="w-full min-h-screen bg-gray-50">
            <DashboardHeader />
            <div className="p-4 md:p-6">
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                        Admin Dashboard
                    </h1>
                    <p className="text-gray-600">
                        Welcome to your admin dashboard. Manage your e-learning platform from here.
                    </p>
                    
                    {/* Dashboard Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                        {/* Stat Cards */}
                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                            <h3 className="text-lg font-semibold text-blue-800">Total Users</h3>
                            <p className="text-2xl font-bold text-blue-600 mt-2">1,234</p>
                        </div>
                        
                        <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                            <h3 className="text-lg font-semibold text-green-800">Courses</h3>
                            <p className="text-2xl font-bold text-green-600 mt-2">56</p>
                        </div>
                        
                        <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                            <h3 className="text-lg font-semibold text-purple-800">Revenue</h3>
                            <p className="text-2xl font-bold text-purple-600 mt-2">$12,456</p>
                        </div>
                        
                        <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
                            <h3 className="text-lg font-semibold text-orange-800">Orders</h3>
                            <p className="text-2xl font-bold text-orange-600 mt-2">289</p>
                        </div>
                    </div>
                    
                    {/* Additional Content */}
                    <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
                            {/* Add recent activity content */}
                        </div>
                        
                        <div className="bg-white border border-gray-200 rounded-lg p-6">
                            <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
                            {/* Add quick actions content */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DashboardHero