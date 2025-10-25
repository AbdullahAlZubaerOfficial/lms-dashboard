"use client";
import React, { useState, useEffect } from "react";
import SideBarProfile from "./SideBarProfile";
import { useLogOutQuery } from "@/redux/features/auth/authApi";
import { signOut } from "next-auth/react";
import { redirect } from "next/navigation";
import ProfileInfo from "./ProfileInfo";
import ChangePassword from "./ChangePassword"


interface Props {
  user: any;
}

const Profile: React.FC<Props> = ({ user }) => {
  const [scroll, setScroll] = useState(false);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [active, setActive] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  const [logout, setLogout] = useState(false)

  const {} = useLogOutQuery(undefined, ({
    skip: !logout ? true : false
  }));

  const logOutHandler = async () => {
     setLogout(true);
    await signOut();
   

  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 85) setScroll(true);
      else setScroll(false);
    };

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", checkMobile);
    
    // Initial check
    checkMobile();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  return (
    <div className="w-full px-4 md:px-6 lg:px-8 xl:px-0 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
        {/* Sidebar */}
        <div
          className={`w-full lg:w-[300px] xl:w-[350px] h-auto lg:h-[450px] dark:bg-slate-900 bg-white border dark:border-[#ffffff1d] border-[#e5e7eb] rounded-lg shadow-sm dark:shadow-sm mt-4 lg:mt-[80px] mb-6 lg:mb-[80px] ${
            scroll && !isMobile ? "lg:sticky lg:top-[120px]" : "lg:sticky lg:top-[30px]"
          } lg:left-0 transition-all duration-300`}
        >
          <SideBarProfile
            user={user}
            active={active}
            avatar={avatar}
            setActive={setActive}
            logOutHandler={logOutHandler}
          />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 min-h-[500px] dark:bg-slate-900 bg-white border dark:border-[#ffffff1d] border-[#e5e7eb] rounded-lg shadow-sm dark:shadow-sm mt-4 lg:mt-[80px] mb-6 lg:mb-[80px] p-6">
          <div className="text-center py-8">
            <h2 className="text-xl md:text-2xl font-Poppins font-semibold dark:text-white text-black mb-4">
              {active === 1 && (<ProfileInfo avatar={avatar} user={user}/>)}
              {active === 2 && (<ChangePassword/>)}
              {active === 3 && "Enrolled Courses"}
              {active === 4 && "Log Out"}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              {active === 1 && "Manage your account settings and preferences"}
              {active === 2 && "Update your password to keep your account secure"}
              {active === 3 && "View all your enrolled courses and progress"}
              {active === 4 && "Secure logout from your account"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;