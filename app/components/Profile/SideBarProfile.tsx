import Image from "next/image";
import React from "react";
import avatarDefault from "../../../public/avatar.png";
import { RiLockPasswordLine, RiUserLine, RiBookReadLine, RiLogoutBoxLine } from "react-icons/ri";
import {MdOutlineAdminPanelSettings} from "react-icons/md";
import Link from "next/link";

interface Props {
  user: any;
  active: number;
  avatar: string | null;
  setActive: (active: number) => void;
  logOutHandler: () => void;
}

const SideBarProfile: React.FC<Props> = ({
  user,
  active,
  avatar,
  setActive,
  logOutHandler,
}) => {
  return (
    <div className="w-full">
      {/* My Account */}
      <div
        className={`w-full flex items-center px-3 py-4 cursor-pointer transition-all duration-300 ${
          active === 1 ? "dark:bg-slate-800 bg-gray-100" : "bg-transparent hover:bg-gray-50 dark:hover:bg-slate-700"
        }`}
        onClick={() => setActive(1)}
      >
        <div className="flex items-center justify-center w-6 h-6 800px:w-8 800px:h-8">
          <RiUserLine size={20} className="dark:text-white text-black" />
        </div>
        <span className="pl-2 text-sm 800px:text-base font-Poppins dark:text-white text-black block">
          My Account
        </span>
      </div>

      {/* Change Password */}
      <div
        className={`w-full flex items-center px-3 py-4 cursor-pointer transition-all duration-300 ${
          active === 2 ? "dark:bg-slate-800 bg-gray-100" : "bg-transparent hover:bg-gray-50 dark:hover:bg-slate-700"
        }`}
        onClick={() => setActive(2)}
      >
        <div className="flex items-center justify-center w-6 h-6 800px:w-8 800px:h-8">
          <RiLockPasswordLine size={20} className="dark:text-white text-black" />
        </div>
        <span className="pl-2 text-sm 800px:text-base font-Poppins dark:text-white text-black block">
          Change Password
        </span>
      </div>

      {/* Enrolled Courses */}
      <div
        className={`w-full flex items-center px-3 py-4 cursor-pointer transition-all duration-300 ${
          active === 3 ? "dark:bg-slate-800 bg-gray-100" : "bg-transparent hover:bg-gray-50 dark:hover:bg-slate-700"
        }`}
        onClick={() => setActive(3)}
      >
        <div className="flex items-center justify-center w-6 h-6 800px:w-8 800px:h-8">
          <RiBookReadLine size={20} className="dark:text-white text-black" />
        </div>
        <span className="pl-2 text-sm 800px:text-base font-Poppins dark:text-white text-black block">
          Enrolled Courses
        </span>
      </div>

      {/* Admin Dashboard */}
{
  user.role == "admin" && (
          <Link
        className={`w-full flex items-center px-3 py-4 cursor-pointer transition-all duration-300 ${
          active === 6 ? "dark:bg-slate-800 bg-gray-100" : "bg-transparent hover:bg-gray-50 dark:hover:bg-slate-700"
        }`}
        href={"/admin"}
      >
        <div className="flex items-center justify-center w-6 h-6 800px:w-8 800px:h-8">
          <MdOutlineAdminPanelSettings size={20} className="dark:text-white text-black" />
        </div>
        <span className="pl-2 text-sm 800px:text-base font-Poppins dark:text-white text-black block">
          Admin Dashboard
        </span>
      </Link>

  )

}


      {/* Log Out */}
      <div
        className={`w-full flex items-center px-3 py-4 cursor-pointer transition-all duration-300 ${
          active === 4 ? "dark:bg-slate-800 bg-gray-100" : "bg-transparent hover:bg-gray-50 dark:hover:bg-slate-700"
        }`}
        onClick={()=>logOutHandler()}
      >
        <div className="flex items-center justify-center w-6 h-6 800px:w-8 800px:h-8">
          <RiLogoutBoxLine size={20} className="dark:text-white text-black" />
        </div>
        <span className="pl-2 text-sm 800px:text-base font-Poppins dark:text-white text-black block">
          Log Out
        </span>
      </div>
    </div>
  );
};

export default SideBarProfile;