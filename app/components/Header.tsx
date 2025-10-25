'use client'
import Link from 'next/link';
import React, { FC, useState, useEffect } from 'react'
import NavItems from '../utils/NavItems';
import { ThemeSwitcher } from '../utils/ThemeSwitcher';
import { HiOutlineMenuAlt3, HiOutlineUserCircle, HiOutlineX } from 'react-icons/hi';
import CustomModal from '../utils/CustomModal';
import Login from "../components/Auth/Login"
import SignUp from "../components/Auth/SignUp"
import Verification from "../components/Auth/Verification"
import { useSelector } from 'react-redux';
import Image from 'next/image';
import avatar from "../../public/avatar.png";
import { useSession } from 'next-auth/react';
import { useLogOutQuery, useSocialAuthMutation } from '@/redux/features/auth/authApi';
import toast from 'react-hot-toast';

interface Props {
    open: boolean;
    setOpen: (open: boolean) => void;
    activeItem: number;
    route: string;
    setRoute: (route: string) => void;
}

const Header: FC<Props> = ({ open, setOpen, activeItem, route, setRoute }) => {
    const [active, setActive] = useState(false);
    const [openSidebar, setOpenSidebar] = useState(false);
    const { user } = useSelector((state: any) => state.auth);
    const { data } = useSession();
    const [socialAuth, { isSuccess, error }] = useSocialAuthMutation();
    const [logout, setLogout] = useState(false);

    const {} = useLogOutQuery(undefined, {
        skip: !logout ? true : false,
    });

    useEffect(() => {
        if (!user) {
            if (data) {
                socialAuth({
                    email: data?.user?.email,
                    name: data?.user?.name,
                    avatar: data.user?.image,
                });
            }
        }
        if (data === null) {
            if (isSuccess) {
                toast.success('Login Successfully');
            }
        }

        if (data === null) {
            setLogout(true);
        }
    }, [data, user]);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 80) {
                setActive(true);
            } else {
                setActive(false);
            }
        };

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleClose = (e: React.MouseEvent) => {
        if ((e.target as HTMLElement).id === 'screen') {
            setOpenSidebar(false);
        }
    };

    return (
        <div className="w-full relative">
            <div
                className={`${
                    active
                        ? 'fixed top-0 left-0 w-full h-[80px] z-[80] border-b dark:border-[#ffffff1c] shadow-xl transition duration-500 bg-white dark:bg-gray-900'
                        : 'w-full border-b dark:border-[#ffffff1c] h-[80px] z-[80] dark:shadow bg-transparent'
                }`}
            >
                <div className="w-[96%] 800px:w-[92%] m-auto py-2 h-full">
                    <div className="w-full h-[80px] flex items-center justify-between p-3">
                        <div>
                            <Link
                                href={'/'}
                                className={`text-[25px] font-Poppins font-[500] text-black dark:text-white`}
                            >
                                ELearning
                            </Link>
                        </div>
                        <div className="flex items-center">
                            <NavItems activeItem={activeItem} isMobile={false} />
                            <ThemeSwitcher />

                            {/* User Circle - Only for larger screens */}
                            <div className="hidden md:block">
                                {user ? (
                                    <Link href={'/profile'}>
                                        <Image
                                            src={
                                                user?.avatar?.url
                                                    ? user.avatar.url
                                                    : user?.avatar
                                                    ? user.avatar
                                                    : avatar
                                            }
                                            alt="Profile"
                                            width={35}
                                            height={35}
                                            className="rounded-full cursor-pointer border border-gray-300 dark:border-gray-600 object-cover"
                                            style={{
                                                border:
                                                    activeItem === 5
                                                        ? '2px solid #ffc107'
                                                        : 'none',
                                            }}
                                        />
                                    </Link>
                                ) : (
                                    <HiOutlineUserCircle
                                        size={25}
                                        className="cursor-pointer dark:text-white text-black"
                                        onClick={() => setOpen(true)}
                                    />
                                )}
                            </div>

                            {/* Menu Icon - Only for mobile */}
                            <div className="md:hidden">
                                <HiOutlineMenuAlt3
                                    className="cursor-pointer dark:text-white text-black"
                                    size={25}
                                    onClick={() => setOpenSidebar(true)}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Sidebar */}
                {openSidebar && (
                    <div
                        className="fixed w-full h-screen top-0 left-0 z-[80] dark:bg-[unset] bg-[#00000024] md:hidden"
                        onClick={handleClose}
                        id="screen"
                    >
                        <div className="w-[70%] fixed z-[80] h-screen bg-white dark:bg-slate-900 dark:bg-opacity-90 top-0 right-0">
                            <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
                                <Link
                                    href={'/'}
                                    className={`text-[25px] font-Poppins font-[500] text-black dark:text-white`}
                                    onClick={() => setOpenSidebar(false)}
                                >
                                    ELearning
                                </Link>
                                <HiOutlineX
                                    className="cursor-pointer dark:text-white text-black"
                                    size={25}
                                    onClick={() => setOpenSidebar(false)}
                                />
                            </div>
                            <NavItems activeItem={activeItem} isMobile={true} />
                            <div className="flex justify-center mt-4">
                                <HiOutlineUserCircle
                                    size={25}
                                    className="cursor-pointer dark:text-white text-black"
                                    onClick={() => {
                                        setOpen(true);
                                        setOpenSidebar(false);
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Modal for Login */}
            {route === 'Login' && open && (
                <CustomModal
                    open={open}
                    setOpen={setOpen}
                    setRoute={setRoute}
                    activeItem={activeItem}
                    component={Login}
                />
            )}

            {/* Modal for Sign-Up */}
            {route === 'Sign-Up' && open && (
                <CustomModal
                    open={open}
                    setOpen={setOpen}
                    setRoute={setRoute}
                    activeItem={activeItem}
                    component={SignUp}
                />
            )}

            {/* Modal for Verification */}
            {route === 'Verification' && open && (
                <CustomModal
                    open={open}
                    setOpen={setOpen}
                    setRoute={setRoute}
                    activeItem={activeItem}
                    component={Verification}
                />
            )}
        </div>
    );
};

export default Header;
