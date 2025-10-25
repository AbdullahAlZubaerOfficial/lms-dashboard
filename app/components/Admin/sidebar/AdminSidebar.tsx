"use client";
import React, { FC, useState, useEffect } from "react";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import {
  FaUsers,
  FaFileInvoice,
  FaChalkboardTeacher,
} from "react-icons/fa";
import {
  MdDashboard,
  MdLiveTv,
  MdLogout,
  MdManageAccounts,
  MdQuestionAnswer,
  MdSettings,
} from "react-icons/md";
import { BiCategoryAlt } from "react-icons/bi";
import { RiTeamLine } from "react-icons/ri";
import { AiOutlineBarChart } from "react-icons/ai";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import avatarIcon from "../../../../public/avatar.png";

interface MenuItemProps {
  title: string;
  to: string;
  icon: JSX.Element;
  selected: string;
  setSelected: React.Dispatch<React.SetStateAction<string>>;
  isMobile?: boolean;
}

const MenuItem: FC<MenuItemProps> = ({
  title,
  to,
  icon,
  selected,
  setSelected,
  isMobile = false,
}) => (
  <Link
    href={to}
    onClick={() => {
      setSelected(title);
      if (isMobile) {
        // Close sidebar on mobile after clicking
        document.body.style.overflow = "unset";
      }
    }}
    className={`flex items-center space-x-3 px-3 py-3 rounded-md cursor-pointer transition-all ${
      selected === title
        ? "bg-blue-600 text-white"
        : "hover:bg-blue-600 hover:text-white text-gray-300"
    } ${isMobile ? "text-base" : "text-sm"}`}
  >
    <span className={`${isMobile ? "text-xl" : "text-lg"}`}>{icon}</span>
    <span className={`font-medium ${isMobile ? "text-base" : "text-sm"}`}>
      {title}
    </span>
  </Link>
);

const AdminSidebar: React.FC = () => {
  const { user } = useSelector((state: any) => state.auth);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("Dashboard");
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Check if mobile on mount and resize
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);
    
    return () => {
      window.removeEventListener("resize", checkIsMobile);
    };
  }, []);

  // Handle body overflow when sidebar is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  if (!mounted) return null;

  const menuItems = [
    { title: "Dashboard", to: "/admin", icon: <MdDashboard /> },
    { title: "Users", to: "/admin/users", icon: <FaUsers /> },
    { title: "Invoices", to: "/admin/invoices", icon: <FaFileInvoice /> },
    { title: "Create Course", to: "/admin/create-course", icon: <FaChalkboardTeacher /> },
    { title: "Live Courses", to: "/admin/live-courses", icon: <MdLiveTv /> },
    { title: "Hero", to: "/admin/hero", icon: <MdManageAccounts /> },
    { title: "FAQ", to: "/admin/faq", icon: <MdQuestionAnswer /> },
    { title: "Categories", to: "/admin/categories", icon: <BiCategoryAlt /> },
    { title: "Manage Team", to: "/admin/manage-team", icon: <RiTeamLine /> },
    { title: "Course Analytics", to: "/admin/analytics", icon: <AiOutlineBarChart /> },
    { title: "Order Analytics", to: "/admin/order-analytics", icon: <AiOutlineBarChart /> },
    { title: "Users Analytics", to: "/admin/users-analytics", icon: <AiOutlineBarChart /> },
    { title: "Settings", to: "/admin/settings", icon: <MdSettings /> },
    { title: "Logout", to: "/logout", icon: <MdLogout /> },
  ];

  const toggleSidebar = () => {
    setOpen(!open);
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="md:hidden fixed top-4 left-4 text-white z-50 text-3xl bg-blue-600 p-2 rounded-md shadow-lg"
        aria-label="Toggle menu"
      >
        {open ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-[#0f1733] text-gray-300 w-64 transform ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 ease-in-out z-40 shadow-2xl`}
      >
        {/* Header */}
        <div className="flex flex-col items-center py-6 border-b border-gray-700 px-4">
          <h1 className="text-xl font-bold text-white mb-4">ELEARNING</h1>
          <div className="w-20 h-20 rounded-full border-4 border-blue-500 overflow-hidden">
            <Image
              src={user?.avatar?.url || avatarIcon}
              alt="Admin"
              width={80}
              height={80}
              className="object-cover w-full h-full"
              priority
            />
          </div>
          <h2 className="mt-3 text-base font-semibold text-white">
            {user?.name || "Admin"}
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            {user?.role || "Admin"}
          </p>
        </div>

        {/* Menu List */}
        <nav className="px-4 py-4 space-y-2 overflow-y-auto h-[calc(100vh-200px)]">
          {menuItems.map((item, idx) => (
            <MenuItem
              key={idx}
              {...item}
              selected={selected}
              setSelected={setSelected}
              isMobile={isMobile}
            />
          ))}
        </nav>
      </div>

      {/* Overlay for mobile */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/70 md:hidden z-30 backdrop-blur-sm"
          aria-hidden="true"
        />
      )}
    </>
  );
};

export default AdminSidebar;