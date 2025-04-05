"use client";

import { useState, useRef } from "react";
import { DetailData } from "@/data/Explore";
import { useRouter } from 'next/navigation'
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaRegHeart, FaHeart } from "react-icons/fa";

const Detail = () => {

    const [favorites, setFavorites] = useState<Record<number, Record<number, boolean>>>({});
    const [activeSlide, setActiveSlide] = useState(0);
    const sliderRef = useRef<InstanceType<typeof Slider> | null>(null);
    const router = useRouter();

    const toggleFavorite = (itemId: number, imgIndex: number) => {
        setFavorites((prev) => ({
            ...prev,
            [itemId]: {
                ...(prev[itemId] || {}),
                [imgIndex]: !prev[itemId]?.[imgIndex] || false,
            },
        }));
    };

    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
        afterChange: (index: number) => setActiveSlide(index),
    };

    const handleNavigate = (id: number | string) => {
        router.push(`/detail/${id}`);
    };

    return (
        <div className="grid grid-cols-1 gap-3 mt-[12px]">
            {DetailData.map((item, index) => (
                <div key={index} className="bg-white border border-[#CECECE] rounded-lg shadow-md px-[8px] py-[8px] flex gap-4 items-center overflow-hidden cursor-pointer"  onClick={() => handleNavigate(item.id)}>
                    <div className="relative w-[37%] overflow-hidden">
                        <Slider ref={sliderRef} {...settings}>
                            {item.image?.map((imgSrc, index) => (
                                <div key={index} className="relative">
                                    <Image
                                        src={imgSrc}
                                        alt={item.label as string}
                                        width={385}
                                        height={289}
                                        className="rounded-md"
                                    />
                                    <div className="flex gap-2 absolute left-1/3 bottom-[0.5rem]">
                                        {item.image?.map((_, idx) => (
                                            <button
                                                key={idx}
                                                className={`w-[24px] h-[3px] cursor-pointer rounded-md bg-[#B0B0B0] ${idx === activeSlide ? "bg-white" : ""
                                                    }`}
                                                onClick={() => sliderRef.current?.slickGoTo(idx)}
                                            ></button>
                                        ))}
                                    </div>
                                    <div
                                        className="absolute top-2 right-2 text-[#F7F7F7]/50 text-[24px] cursor-pointer"
                                        onClick={() => toggleFavorite(item.id, index)}
                                    >
                                        {favorites[item.id]?.[index] ? (
                                            <FaHeart className="text-white" />
                                        ) : (
                                            <FaRegHeart />
                                        )}
                                    </div>
                                    {item.feature && (
                                        <div className={`absolute left-2 top-2 text-white px-[8px] py-[4px] rounded-full font-plusjakarta font-extrabold text-[11px]
                                            ${item.feature === "Instant booking" ? "bg-[#001B48]" : "bg-[#C3974C]"}
                                           `}>
                                            {item.feature}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </Slider>
                    </div>

                    <div className="pt-[4px] border-r border-[#D1D1D1] pr-5 w-[70%]">
                        <h3 className="font-plusjakarta font-extrabold text-[19px] text-[#0061B1]">{item.label}</h3>
                        <div className="flex items-center gap-1 mt-[11px]">
                            <div className="flex items-center">
                                <div className="flex gap-0.5 items-center">
                                    {item.arrays?.map((sk, index) => (
                                        <div key={index} className="flex items-center">
                                            <Image key={index} src={sk.imgstar as string} alt='img' width={10} height={10} />
                                        </div>
                                    ))}
                                </div>
                                <span className="ml-1 text-[#1E1E1E] font-plusjakarta font-normal text-[13px]">{item.per}</span>
                            </div>
                            <p className="text-[#888888] font-normal font-plusjakarta text-[11px]">{item.review}</p>
                        </div>
                        <div className="flex items-center mt-[12px]">
                            {item.icon && <item.icon className="text-[#012A50]" />}
                            <span className="ml-1 text-[#012A50] font-plusjakarta font-extrabold text-[13px]">{item.location}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-[8px]">
                            {item.arrayft?.map((ft, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-2 py-[10px] px-[16px] border border-[#E8E8E8] bg-white rounded-md"
                                    style={{ boxShadow: "0px 4px 24px 0px #B5B5B540" }}
                                >
                                    {ft.img && (
                                        <Image src={ft.img} alt={ft.label as string} width={16} height={16} />
                                    )}
                                    {ft.icon && <ft.icon className="text-[#122B3F] text-[16px]" />}
                                    <span className="ml-1 font-normal text-[13px] text-[#1A2C37] font-plusjakarta">{ft.label}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-1 mt-[8px] items-center">
                            {item.arraysk?.map((sk, index) => (
                                <div key={index} className="flex items-center gap-2 py-[5px] px-[8px] border border-[#E8E8E8] bg-white rounded-md"
                                    style={{ boxShadow: "0px 4px 24px 0px #B5B5B540" }}>
                                    {sk.img && <Image src={sk.img} alt={sk.label as string} width={12} height={12} />}
                                    <span className="ml-1 font-plusjakarta font-normal text-[13px] text-[#6D6D6D]">{sk.label}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex gap-2 mt-[28px] items-center">
                            {item.arrayv?.map((sk, index) => (
                                <div key={index} className="flex items-center">
                                    <Image key={index} src={sk.img as string} alt='img' width={54} height={44} className="rounded-md cursor-pointer" />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="pt-[1px] flex flex-col justify-between h-[16rem] w-[20%]">
                        <div className="flex justify-end">
                            <p className="gradient-text font-extrabold text-end text-[13px] font-plusjakarta max-w-[8rem]">{item.luxury}</p>
                        </div>
                        <div className="flex flex-col items-end">
                            <p className="text-[#3D3D3D] font-normal text-[13px] font-plusjakarta">
                                {item.from}
                            </p>
                            <p className="text-[#C3974C] font-plusjakarta font-extrabold text-[23px]">
                                {item.price}
                            </p>
                            <p className="text-[#3D3D3D] font-plusjakarta font-normal text-[13px]">{item.day}</p>
                            <button className="px-[24px] py-[8px] mt-1 cursor-pointer font-plusjakarta font-extrabold text-[13px] bg-[#001B48] text-white rounded-full"
                                onClick={() => handleNavigate(item.id)}
                            >
                                {item.btn}
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Detail;