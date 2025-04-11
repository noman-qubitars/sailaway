"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiOutlineMenu } from "react-icons/hi";
import { MenuItems, NavbarData } from "@/data/Navbar";
import Filter from "./Filter";
import { IoSearch } from "react-icons/io5";
import SigninForm from "../Authentication/SigninForm";
import ForgetPasswordForm from "../Authentication/ForgetPasswordForm";
import OtpVerificationForm from "../Authentication/OtpVerificationForm";
import ResetPasswordForm from "../Authentication/ResetPasswordForm";
import ResetPasswordDoneForm from "../Authentication/ResetPasswordDone";
import SignupForm from "../Authentication/SignupForm";
import SailAwayCard from "../SailAwayCard";
import { IoClose } from "react-icons/io5";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [authView, setAuthView] = useState<"signin" | "signup" | "forget" | "otp" | "reset" | "resetdone">("signin");
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [showFilterContent, setShowFilterContent] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setScrolled(true);
                setShowFilterContent(false);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleMenuClick = (label: string) => {
        if (label === "Sign in") {
            setAuthView("signin");
            setIsModalOpen(true);
        } else if (label === "Sign up") {
            setAuthView("signup");
            setIsModalOpen(true);
        }
        setIsOpen(false); // close dropdown
    };

    useEffect(() => {
        if (isModalOpen) {
            document.body.classList.add("overflow-hidden");
        } else {
            document.body.classList.remove("overflow-hidden");
        }
        return () => {
            document.body.classList.remove("overflow-hidden");
        };
    }, [isModalOpen]);


    return (
        <div
            className={`w-full transition-colors duration-500 bg-white border-b border-b-[#C3C3C3] boxshadow-navbar`}
        >
            <div className={`hidden md:block max-w-7xl mx-auto bg-white px-6 pb-4 sm:pb-4 
            ${showFilterContent
                    ? "h-[10.2rem]"
                    : scrolled
                        ? "h-[5.7rem]"
                        : "h-[10.2rem]"
                }`}
            >
                <div className="flex justify-between items-center pt-[20px] z-10 relative">
                    <Link href="/" className="hidden md:block">
                        <h2 className="font-extrabold md:text-[21px] lg:text-[23px] text-primary font-plusjakarta">
                            SailAway Charters
                        </h2>
                    </Link>
                    <h2
                        className={`hidden md:block font-normal md:text-[20px] lg:text-[22px] font-gloss gradient-text lg:ml-[2rem] xl:ml-[6.5rem] transition-all duration-500 ease-in-out
                        ${showFilterContent
                                ? "opacity-100 translate-y-0"
                                : scrolled
                                    ? "opacity-0 -translate-y-5"
                                    : "opacity-100 translate-y-0 pt-2"
                            }`}
                    >
                        The sea calls, luxury answers.
                    </h2>
                    <div
                        className={`hidden md:flex bg-white border border-[#D6D6D6] rounded-full fixed py-2 left-1/2 transform -translate-x-1/2 transition-all duration-500 ease-in-out
                        ${showFilterContent ? "opacity-0 pointer-events-none" : scrolled ? "top-5 opacity-100" : "top-16 opacity-0"}`}>
                        {NavbarData.map((item, index) => (
                            <button key={item.id} className={`cursor-pointer flex items-center gap-2 outline-none first:pl-[15px] pl-[10px] z-10 ${index !== NavbarData.length - 1 ? "border-r border-[#888888]" : ""} ${index === NavbarData.length - 1 ? "pr-[10px]" : "pr-[10px]"
                                }`}
                                onClick={() => {
                                    setShowFilterContent(true)
                                }}>
                                <div className="pt-0.5 hidden lg:block">
                                    {item.icon && typeof item.icon === "function" && <item.icon className="text-[16px] text-[#012A50]" />}
                                    {item.ico && typeof item.ico === "string" && (
                                        <Image src={item.ico} alt='img' width={15} height={15} />
                                    )}
                                </div>
                                <h2 className="font-plusjakarta font-semibold md:text-[13px] lg:text-[14px] text-start text-[#122B3F]">
                                    {item.label}
                                </h2>
                                {index === NavbarData.length - 1 && (
                                    <div className="hidden ml-[10px] w-[30px] h-[30px] rounded-full bg-[#C3974C] lg:flex justify-center items-center"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {item.serchicon && typeof item.serchicon === "function" && <item.serchicon className="text-[16px] text-white" />}
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                    <div className="hidden md:flex items-center gap-3">
                        <h3 className="hidden xl:block font-plusjakarta font-extrabold text-[16px] text-blue-accent cursor-pointer">
                            List Your Yacht
                        </h3>
                        <button
                            className="flex items-center bg-white boxshadow-btn gap-2 z-10 font-medium cursor-pointer min-w-[112px] h-[26px] border border-[#E4E4E4] text-button rounded-full font-plusjakarta text-[13px]"
                        >
                            <div className="flex items-center pl-[0.4rem] pr-2 gap-1 border-r border-[#888888]">
                                <Image src="/images/world.svg" alt="world" width={13} height={13} />
                                <span>ENG</span>
                            </div>
                            <span>$USD</span>
                        </button>
                        <button
                            className="relative flex items-center z-10 gap-3 border border-[#D4D4D4] rounded-full px-3 py-2 cursor-pointer"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            <HiOutlineMenu className="text-[#7B7B7B] cursor-pointer" />
                            <Image src="/images/avator.svg" alt="avatar" width={28} height={28} />
                            {isOpen && (
                                <div
                                    ref={dropdownRef}
                                    className="absolute boxshadow-btn-one right-0 top-12 py-[5px] px-[4px] w-[162px] border border-[#E7E7E7] bg-white shadow-lg rounded-lg overflow-hidden"
                                >
                                    {MenuItems.map((item) => (
                                        <Link
                                            key={item.id}
                                            href=""
                                            onClick={() => handleMenuClick(item.label)}
                                            className="block px-3 py-2 bg-white hover:text-white rounded-lg hover:font-bold font-medium text-[#454545] text-start hover:bg-[#001B48]"
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </button>
                    </div>
                </div>
                <div className={`hidden md:flex justify-center pt-[20px] transition-all duration-500 ease-in-out transform-gpuwill-change-[opacity,transform]
                    ${showFilterContent
                        ? "opacity-100 translate-y-0"
                        : scrolled
                            ? "opacity-0 -translate-y-20"
                            : "opacity-100 translate-y-0"
                    }
                    `}
                >
                    <Filter />
                </div>
                <div className={`flex sm:flex md:hidden justify-center pt-[20px] transition-all duration-500 ease-in-out transform-gpuwill-change-[opacity,transform]
                    ${showFilterContent
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-20"
                    }
                    `}
                >
                    <Filter />
                </div>
            </div>
            <div className={`md:hidden max-w-7xl mx-auto bg-white px-6 ${showFilterContent ? "h-[10.2rem]" : "h-auto"}`}>
                <div className="pt-[20px]">
                    <div className="bg-white rounded-full shadow-lg flex sm:flex md:hidden gap-1 items-center justify-center h-[40px]"
                        onClick={() => { setShowFilterContent(true) }}>
                        <IoSearch className="text-[16px] text-black" />
                        <h3 className="font-plusjakarta font-extrabold text-[16px] text-blue-accent cursor-pointer">
                            Start Your Search
                        </h3>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#A7A7A7]/50 bg-opacity-50">
                    <div className="bg-white rounded-xl w-[500px] sm:w-[500px] xl:w-[1100px] flex gap-6 p-6 relative shadow-xl animate-fadeIn">
                        <div className="w-[770px]">
                            {authView === "signin" && (
                                <SigninForm onForget={() => setAuthView("forget")} onSignup={() => setAuthView("signup")} />
                            )}
                            {authView === "forget" && (
                                <ForgetPasswordForm onNext={() => setAuthView("otp")} onSignup={() => setAuthView("signup")} />
                            )}
                            {authView === "otp" && (
                                <OtpVerificationForm onNext={() => setAuthView("reset")} />
                            )}
                            {authView === "reset" && (
                                <ResetPasswordForm onNext={() => setAuthView("resetdone")} />
                            )}
                            {authView === "resetdone" && (
                                <ResetPasswordDoneForm onNext={() => setAuthView("signin")} />
                            )}
                            {authView === "signup" && <SignupForm onSignin={() => setAuthView("signin")} />}
                            <IoClose className="text-[#1C274C] text-[24px] cursor-pointer absolute right-5 top-4 block xl:hidden"  onClick={() => setIsModalOpen(false)} />
                        </div>
                        <div className="hidden xl:block">
                            <SailAwayCard onClose={() => setIsModalOpen(false)} />
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Navbar;