"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { InfoData, InfoItem } from "@/data/Info";
import { FaWhatsapp } from "react-icons/fa";


const Info = () => {

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleClick = (item: InfoItem) => {
        if (item.label === "Contact Us") {
            setIsModalOpen(true);
        } else if (item.label === "PDF") {
            const link = document.createElement("a");
            link.href = item.href || "/images/scope.pdf";
            link.download = "scope.pdf";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            window.open(item.href, "_blank");
        }
    };


    return (
        <>
            <div className="w-full transition-colors duration-500 bg-white border-b border-b-[#C3C3C3] boxshadow-navbar">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <Link href="/" className="hidden md:block">
                        <h2 className="font-extrabold md:text-[21px] lg:text-[23px] text-primary font-plusjakarta text-center">
                            SailAway Charters
                        </h2>
                    </Link>
                </div>
            </div>
            <div className="h-[calc(100vh-2rem)] flex items-center justify-center">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {InfoData.map((item) => (
                        <div
                            key={item.id}
                            onClick={() => handleClick(item)}
                            className="flex flex-col items-center justify-center cursor-pointer transition hover:scale-105"
                        >
                            <div className="w-[120px] h-[120px] flex items-center relative">
                                <Image
                                    src={item.img}
                                    alt={item.label}
                                    width={100}
                                    height={100}
                                    className="object-cover rounded-md w-[100px]"
                                />
                            </div>
                            <p className="mt-3 text-base font-semibold text-customblack text-center text-black">
                                {item.label}
                            </p>
                        </div>
                    ))}
                </div>
                {/* Modal */}
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
                        <div className="bg-white p-6 rounded-lg max-w-sm w-full relative">
                            <button
                                className="absolute top-2 right-3 text-black text-xl cursor-pointer"
                                onClick={() => setIsModalOpen(false)}
                            >
                                ✕
                            </button>
                            <div className="flex justify-center">
                             <Image src="/images/avator.svg" alt="avatar" width={28} height={28} />
                            </div>
                            <h3 className="text-lg font-semibold mb-4 text-black">Contact Us</h3>
                            <form className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="Name"
                                    className="w-full border border-gray-300 rounded-md p-2 text-black"
                                />
                                <input
                                    type="email"
                                    placeholder="Email"
                                    className="w-full border border-gray-300 rounded-md p-2 text-black"
                                />
                                <input
                                    type="text"
                                    placeholder="WhatsApp Number"
                                    className="w-full border border-gray-300 rounded-md p-2 text-black"
                                />
                                <button
                                    type="submit"
                                    className="w-full text-white p-2 flex justify-center gap-2 items-center rounded-full font-semibold cursor-pointer bg-[#022252]"
                                >
                                    <FaWhatsapp />
                                    Submit
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default Info;
