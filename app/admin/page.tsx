"use client";
import React from "react";
import Heading from "../utils/Heading";
import AdminSidebar from "../components/Admin/sidebar/AdminSidebar";
import AdminProtected from "../hooks/adminProtected";
import DashboardHero from "../components/Admin/DashboardHero";

interface Props {}

const Page = (props: Props) => {
  return (
    <AdminProtected>
      <Heading
        title="Elearning - Admin"
        description="ELearning is a platform for students to learn and get help from teachers"
        keywords="Programming, MERN, Redux, Machine Learning"
      />
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar - Hidden on mobile, shown on desktop */}
        <div className="hidden md:block md:w-64 flex-shrink-0">
          <AdminSidebar />
        </div>
        
        {/* Mobile Sidebar - Controlled by state */}
        <div className="md:hidden">
          <AdminSidebar />
        </div>
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col md:ml-0 w-full">
          <DashboardHero />
        </div>
      </div>
    </AdminProtected>
  );
};

export default Page;