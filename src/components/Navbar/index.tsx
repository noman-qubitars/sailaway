"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { HiOutlineMenu } from "react-icons/hi";
import { MenuItems, NavbarData } from "@/data/Navbar";
import Filter from "./Filter";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY === 0) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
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

    return (
        <div
            className={`w-full transition-colors duration-500 bg-white border-b border-b-[#C3C3C3] boxshadow-navbar`}
        >
            <div className={`max-w-7xl mx-auto px-6 pb-4 sm:pb-4 ${isVisible ? "h-[11.5rem]" : "h-[5.7rem]"}`}>
                <div className="flex justify-between items-center pt-[30px] z-10 relative">
                    <Link href="/">
                        <h2 className="font-extrabold text-[23px] text-primary font-plusjakarta">
                            SailAway Charters
                        </h2>
                    </Link>
                    <h2 className={`hidden lg:block font-normal text-[22px] font-gloss gradient-text ml-[6rem] transition-all duration-500 ease-in-out
                        ${scrolled ? "opacity-0 translate-y-[-20px]" : "opacity-100 translate-y-0"}
                        `}>
                        The sea calls, luxury answers.
                    </h2>
                    <div className={`flex space-x-2 bg-white border border-[#D6D6D6] rounded-full fixed left-1/2 transform -translate-x-1/2 transition-all duration-500 ease-in-out ${scrolled ? "top-6 opacity-100" : "top-16 opacity-0"}`}>
                        {NavbarData.map((item, index) => (
                            <button key={item.id} className={`cursor-pointer flex items-center gap-2 py-[10px] first:pl-[15px] pl-[10px] z-10 ${index === NavbarData.length - 1 ? "pr-[10px]" : "pr-[10px]"
                                }`}>
                                <h2 className="font-plusjakarta font-semibold text-[14px] text-start text-[#122B3F]">
                                    {item.label}
                                </h2>
                                {index === NavbarData.length - 1 && (
                                    <div className="ml-[10px] w-[30px] h-[30px] rounded-full bg-[#C3974C] flex justify-center items-center"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {item.serchicon && typeof item.serchicon === "function" && <item.serchicon className="text-[16px] text-white" />}
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-2">
                        <h3 className="font-plusjakarta font-extrabold text-[16px] text-blue-accent cursor-pointer">
                            List Your Yacht
                        </h3>
                        <button
                            className="flex items-center bg-white boxshadow-btn gap-1 z-10 font-medium cursor-pointer min-w-[103px] h-[26px] border border-[#E4E4E4] text-button rounded-full font-plusjakarta text-[13px]"
                        >
                            <div className="flex items-center pl-[0.4rem] pr-1 gap-1 border-r border-[#888888]">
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
                                            href={item.href}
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
                <div className={`flex justify-center pt-[30px] transition-all duration-500 ease-in-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-20 z-0"}`}>
                    <Filter />
                </div>
            </div>
        </div>
    );
};

export default Navbar;