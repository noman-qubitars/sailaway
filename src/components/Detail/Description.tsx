"use client";

import { useState } from 'react';
import { DescriptionData } from '@/data/Detail';
import Image from 'next/image';
// import { GoogleMap, LoadScript, Circle } from "@react-google-maps/api";
import Calendar from './Calendar';
import Slider from "react-slick";
import Slides from './Slides';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

interface DescriptionProps {
    data: {
        id: number | string;
        label: string;
        price: string;
        day: string;
    };
}

interface CustomPrevArrowProps {
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    className?: string;
    style?: React.CSSProperties;
}

const Description: React.FC<DescriptionProps> = ({ data }) => {

    const [activeIndex, setActiveIndex] = useState<number>(0);

    const handleToggle = (index: number) => {
        setActiveIndex(activeIndex === index ? -1 : index); // Toggle visibility
    };

    const CustomPrevArrow = (props: CustomPrevArrowProps) => {
        const { onClick } = props;
        return (
            <button
                onClick={onClick}
                className="absolute left-[-10px] shadow-lg flex items-center justify-center w-[63px] h-[51px] rounded-r-full cursor-pointer top-1/2 transform -translate-y-1/2 z-50 bg-white gradient-text"
            >
                <IoIosArrowBack size={25} />
            </button>
        );
    };

    const CustomNextArrow = (props: CustomPrevArrowProps) => {
        const { onClick } = props;
        return (
            <button
                onClick={onClick}
                className="absolute right-[-10px] shadow-xl flex items-center justify-center w-[63px] h-[51px] rounded-l-full cursor-pointer top-1/2 transform -translate-y-1/2 z-50 bg-white gradient-text"
            >
                <IoIosArrowForward size={25} />
            </button>
        );
    };

    const settings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: true,
        prevArrow: <CustomPrevArrow />,
        nextArrow: <CustomNextArrow />,
    };

    // const mapContainerStyle = {
    //     width: "100%",
    //     height: "300px",
    //     borderRadius: "8px",
    // };

    // const center = {
    //     lat: 46.1603, // Latitude for La Rochelle, France
    //     lng: -1.1511, // Longitude for La Rochelle, France
    // };

    // const options = {
    //     disableDefaultUI: true, // Hide default controls
    //     zoomControl: true, // Allow zooming
    // };

    // const circleOptions = {
    //     strokeColor: "#022252",
    //     strokeOpacity: 0.8,
    //     strokeWeight: 2,
    //     fillColor: "#022252",
    //     fillOpacity: 0.2,
    //     radius: 20000, // Radius in meters (20km)
    // };

    return (
        <div>
            {DescriptionData.map((item, index) => (
                <div key={index} className='mt-[25px]'>
                    <div className='flex items-center gap-1'>
                        <Image
                            src={item.img}
                            alt="icon"
                            width={20}
                            height={22}
                        />
                        <p className="font-plusjakarta font-extrabold text-[19px] text-[#C3974C]">
                            {item.label}
                        </p>
                    </div>
                    <p className="font-plusjakarta font-normal text-[#1E1E1E] text-[16px] mt-[12px]">
                        {item.desp.split("{label}")[0]}
                        <span className="font-bold">
                            {data?.label}
                        </span>
                        {item.desp.split("{label}")[1]}
                        <span className="font-bold">
                            {item.boldText}
                        </span>
                    </p>
                    <p className="font-plusjakarta font-normal text-[#1E1E1E] text-[16px] mt-[12px]">
                        {item.despt?.split("{label}")[0]}
                        <span className="font-bold">
                            {data?.label}
                        </span>
                        {item.despt?.split("{label}")[1]}
                    </p>
                    <p className="font-plusjakarta font-bold text-[#1E1E1E] text-[16px] mt-[12px] pb-[16px] border-b border-[#B0B0B0]">
                        {item.ready}
                    </p>
                    <div className='flex items-center gap-2 mt-[16px]'>
                        <Image src={item.imgA} alt='img' width={21} height={23} />
                        <p className='text-[#001B48] font-extrabold text-[19px] font-plusjakarta'>{item.amenities}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-[12px]">
                        {item.amen?.map((category, index) => (
                            <div key={index}>
                                <div className="flex items-center gap-2 mb-3">
                                    <Image src={category.img as string} alt="icon" width={19} height={19} />
                                    <h3 className="text-[19px] font-plusjakarta font-semibold text-[#005292]">{category.title}</h3>
                                </div>
                                <div className="space-y-3">
                                    {category.items?.map((item, itemIndex) => (
                                        <div key={itemIndex} className="flex items-center gap-2">
                                            <Image src={item.img as string} alt="icon" width={12} height={12} />
                                            <span className="text-[13px] font-normal font-plusjakarta text-[#1E1E1E]">{item.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className='border-b border-[#B0B0B0]'>
                        <button className='mb-[16px] px-[16px] py-[8px] mt-[16px] cursor-pointer text-[#012A50] font-extrabold text-[13px] font-plusjakarta border border-[#012A50] rounded-full'>
                            {item.btn}
                        </button>
                    </div>
                    <div className='flex items-center gap-2 my-[16px]'>
                        <Image src={item.imgAdd} alt="" width={18} height={18} />
                        <p className='text-[#001B48] font-extrabold text-[19px] font-plusjakarta'>{item.add}</p>
                    </div>
                    <div className='space-y-3'>
                        {item.jacuzzi.map((category, index) => (
                            <div key={index} className='flex items-center gap-2'>
                                <Image src={category.img as string} alt='img' width={10} height={10} />
                                <p className='text-[#1E1E1E] font-normal text-[13px] font-plusjakarta'>{category.label}</p>
                            </div>
                        ))
                        }
                    </div>
                    <div className='border-b border-[#B0B0B0]'>
                        <button className='mb-[16px]  px-[16px] py-[8px] mt-[16px] cursor-pointer text-[#012A50] font-extrabold text-[13px] font-plusjakarta border border-[#012A50] rounded-full'>
                            {item.btnv}
                        </button>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-[16px]">
                        {item.watch.map((category, index) => (
                            <div key={index} className="flex flex-col">
                                <div className="flex items-center gap-2">
                                    <Image src={category.img as string} alt="img" width={20} height={20} />
                                    <p className="text-[#1E1E1E] font-bold font-plusjakarta text-[16px]">
                                        {category.label}
                                    </p>
                                </div>
                                {category.title && (
                                    <p className="font-plusjakarta font-normal text-[#1E1E1E] text-[16px] pl-[30px]">
                                        {category.title.split("{label}")[0]}{" "}
                                        <span className="font-bold">{data?.label}</span>
                                        {category.title.split("{label}")[1]}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className='flex items-center gap-1 mt-[16px]'>
                        <Image src={item.imgg} alt='img' width={24} height={24} />
                        <p className='text-[#C3974C] font-plusjakarta font-extrabold text-[19px]'>{item.good}</p>
                    </div>
                    <div className="space-y-4 mt-[16px]">
                        {item.gooda.map((category, index) => (
                            <div key={index} className="grid grid-cols-2 gap-4 last:pb-[24px] last:border-b last:border-[#B0B0B0]">
                                <p className="font-bold text-[#012A50]">{category.title}</p>
                                <div className="space-y-1">
                                    {(category.detail ?? []).map((detail, idx) => (
                                        <p key={idx} className="text-[#1E1E1E]">{detail}</p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className='flex items-center gap-2 mt-[16px]'>
                        {item.iconl && <item.iconl className="text-[#012A50] text-[24px]" />}
                        <p className='text-[#001B48] font-extrabold text-[19px] font-plusjakarta'>{item.location}</p>
                    </div>
                    <div className='mt-[16px] flex items-center gap-1'>
                        <p className='text-[#005292] font-medium text-[19px] font-plusjakarta'>{item.locationmap}</p>
                        <p className='text-[#005292] font-medium text-[19px] font-plusjakarta underline cursor-pointer'>{item.loc}</p>
                    </div>
                    <div className='mt-[16px] pb-[16px] border-b border-[#B0B0B0]'>
                        {/* <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}>
                            <GoogleMap mapContainerStyle={mapContainerStyle} zoom={9} center={center} options={options}>
                                <Circle center={center} options={circleOptions} />
                            </GoogleMap>
                        </LoadScript> */}
                    </div>
                    <div className='flex items-center gap-2 mt-[16px]'>
                        {item.question && <item.question className="text-[#012A50] text-[24px]" />}
                        <p className='text-[#001B48] font-extrabold text-[19px] font-plusjakarta'>{item.freq}</p>
                    </div>
                    <div className="space-y-4 mt-[16px]">
                        {item.faq.map((item, index) => (
                            <div key={index} className="grid grid-cols-2 gap-4 last:pb-[16px] last:border-b last:border-[#B0B0B0]">
                                <p
                                    className={`text-[19px] font-plusjakarta pl-[20px] py-[8px] cursor-pointer 
                            ${activeIndex === index ? 'font-extrabold text-[#012A50] h-[2.7rem] border-l-2 border-l-[#012A50] bg-[#EEF8FF] rounded-r-md' : 'font-semibold text-[#1E1E1E]'}
                        `}
                                    onClick={() => handleToggle(index)}
                                >
                                    {item.question}
                                </p>
                                {activeIndex === index && (
                                    <p className="text-[#1E1E1E] font-plusjakarta rounded-md font-normal text-[16px] py-[10px] px-[10px] bg-[#EEF8FF]">{item.answer}</p>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className='mt-[16px] flex justify-end items-center gap-1'>
                        <p className='text-[##888888] font-medium text-[14px] font-plusjakarta'>{item.missing}</p>
                        <p className='text-[#0063FF] font-extrabold text-[19px] font-plusjakarta'>{item.yes}</p>
                    </div>
                    <div className='mt-[16px] flex items-center gap-2'>
                        <Image src={item.imgreview} alt='img' width={16} height={18} />
                        <p className="font-plusjakarta font-extrabold text-[#001B48] text-[19px]">
                            {item.review.split("{label}")[0]}
                            <span className="font-bold">
                                {data?.label}
                            </span>
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-[16px] pb-[16px] border-b border-[#B0B0B0]">
                        <div className="flex items-start gap-2">
                            <div className="px-[8px] py-[4px] rounded-lg text-white bg-gradient-to-r from-[#022252] to-[#013D70]">
                                {item.reviewA[0]?.number}
                            </div>
                            <p className="text-[#012A50] font-extrabold text-[19px] font-plusjakarta">{item.reviewA[0]?.excellent}</p>
                            <p className="text-[#005292] font-normal text-[19px] font-plusjakarta">{item.reviewA[0]?.ex}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-x-5 gap-y-2">
                            {item.reviewA[1]?.quality?.map((q, qIndex) => (
                                <div key={qIndex} className="flex flex-col">
                                    <p className="text-[#1E1E1E] font-plusjakarta font-normal text-[14px]">
                                        {q.label}
                                    </p>
                                    <div className='flex items-center gap-2'>
                                        <div className="h-2 bg-[#012A50] rounded-full w-full"></div>
                                        <p className="text-[#1E1E1E] font-plusjakarta font-normal text-[14px]">{q.number}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='flex items-center gap-2 mt-[16px]'>
                        <Image src={item.calendar} alt='img' width={16} height={16} />
                        <p className='text-[#001B48] font-extrabold text-[19px] font-plusjakarta'>{item.calendarl}</p>
                    </div>
                    <div className='mt-[16px] flex flex-col items-center gap-4'>
                        <Calendar />
                        <div className='flex items-center gap-4'>
                            {item.unA.map((item, index) => (
                                <div key={index} className='flex items-center gap-2'>
                                    <div className={`w-[16px] h-[16px] rounded-md ${item.label === "Unavailable" ? "bg-[#D1D1D1]" : "bg-gradient-to-r from-[#022252] to-[#013D70]"}`} />
                                    <p className='text-[#1E1E1E] font-normal text-[16px] font-plusjakarta'>{item.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="mt-[50px]">
                        <Slider {...settings}>
                            {item.dateAvailability.map((item, index) => (
                                <div
                                    key={index}
                                    className={`text-center px-4 relative z-0 ${(index + 1) % 4 === 0 ? "" : "border-r border-[#D1D1D1]"
                                        }`}
                                >
                                    <p className="font-medium font-plusjakarta text-[14px] text-[#000000]">
                                        {item.startDate} – {item.endDate}
                                    </p>
                                    <p
                                        className={`text-[14px] font-medium font-plusjakarta mt-1 ${item.status === "Reserved" ? "text-[#FF4234]" : "text-[#00B45F]"
                                            }`}
                                    >
                                        {item.status}
                                    </p>
                                </div>
                            ))}
                        </Slider>
                    </div>
                    <div className='mt-[34px] bg-[#EEF8FF] border border-[#D1D1D1] flex justify-between rounded-md shadow-md py-[12px] px-[16px]'>
                        <div className='flex gap-2 h-[1.6rem]'>
                            <p className='text-[#001B48] font-extrabold text-[19px] font-plusjakarta border-r-2 border-[#001B48] pr-2'>{data?.label}</p>
                            <p className='text-[#001B48] font-extrabold text-[19px] font-plusjakarta'>{item.luxury}</p>
                        </div>
                        <div className='flex flex-col gap-3 items-end'>
                            <div className='flex items-center gap-2'>
                                <Image src={item.imgalways} alt='img' width={24} height={24} />
                                <p className='text-[#012A50] font-medium text-[13px] font-plusjakarta'>{item.always}</p>
                            </div>
                            <div className='flex items-end flex-col'>
                                <p className='text-[#3D3D3D] font-normal text-[13px] font-plusjakarta'>{item.starting}</p>
                                <div className='flex items-center gap-1'>
                                    <p className='text-[#C3974C] font-bold text-[20px] font-plusjakarta'>{data?.price}</p>
                                    <p className='text-[#3D3D3D] font-normal text-[13px] font-plusjakarta'>{data?.day}</p>
                                </div>
                            </div>
                            <button className='bg-[#001B48] text-white cursor-pointer font-normal text-[13px] font-plusjakarta px-[24px] py-[8px] rounded-full'>
                                {item?.check}
                            </button>
                        </div>
                    </div>
                    <div className='flex items-center justify-end gap-2 mt-[16px] pb-[16px] border-b border-[#B0B0B0]'>
                        <div className='flex items-center'>
                            <p className='text-[#1E1E1E] font-extrabold text-[13px] font-plusjakarta'>{item?.not}</p>
                            <p className='text-[#1E1E1E] font-medium text-[13px] font-plusjakarta'>{item?.discover}</p>
                        </div>
                        <button className='bg-[#001B48] text-white cursor-pointer font-normal text-[13px] font-plusjakarta px-[24px] py-[8px] rounded-full'>
                            {item?.request}
                        </button>
                    </div>
                    <div className='flex justify-center mt-[16px]'>
                        <button className='bg-[#001B48] text-white cursor-pointer font-normal text-[13px] font-plusjakarta px-[24px] py-[8px] rounded-full'>
                            {item?.booknow}
                        </button>
                    </div>
                    <div className='flex items-center gap-2 mt-[16px]'>
                        <Image src={item.imgpopular} alt='img' width={24} height={24} />
                        <p className='text-[#001B48] font-extrabold text-[19px] font-plusjakarta'>{item?.popular}</p>
                    </div>
                    <div className='mt-[16px'>
                        <Slides />
                    </div>
                </div>
            ))
            }
        </div>

    );
};

export default Description;