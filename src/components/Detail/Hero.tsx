"use client";

import { useEffect, useState } from "react";
import { BodyHeaderData } from '@/data/Explore';
// import { DetailData } from '@/data/Detail';
// import Gallery from './Gallery';
// import ReservationModal from './ReservationModal';
// import About from './About';
import { useSelector, useDispatch } from "react-redux";
import { yachtData } from "@/lib/features/data/yachtslice";
import type { RootState, AppDispatch } from '@/lib/store/store';

const Hero = ({ index }: { index: string | number }) => {

    const dispatch = useDispatch<AppDispatch>();
    const { yachts, hasFetched } = useSelector((state: RootState) => state.yacht);
    const selectedItem = hasFetched ? yachts[isNaN(Number(index)) ? 0 : Number(index)]?.yacht[0] : null;
    console.log(index, "index")

    // const selectedItem = yachts.find((item) => Number(index) === Number(index));
    // const selectedItem = hasFetched ? yachts[Number(index)] : null;
    const [isScrolled, setIsScrolled] = useState(false);

    console.log(isScrolled);

    useEffect(() => {
        if (!hasFetched) {
            dispatch(yachtData());
        }
    }, [dispatch, hasFetched]);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header className="max-w-7xl mx-auto px-6 py-4 sm:py-6">
            <div className="flex items-center gap-1">
                <h2 className="font-plusjakarta text-[#B0B0B0] font-normal text-[13px]">
                    {BodyHeaderData[0].title}
                </h2>
                <h2 className="font-plusjakarta text-[#B0B0B0] font-normal text-[13px]">
                    {BodyHeaderData[0].main}
                </h2>
                <h2 className="font-plusjakarta text-[#B0B0B0] font-normal text-[13px]">/</h2>
                <p className="font-plusjakarta text-[#012A50] font-normal text-[13px]">{selectedItem?.name}</p>
            </div>
            {/* {DetailData.map((item, index) => (
                <div key={index}>
                    <div className='flex justify-between items-center mt-[20px]'>
                        <div className='flex items-center gap-2'>
                            <h1 className="font-plusjakarta text-[#012A50] font-extrabold text-[33px]">{selectedItem?.label}</h1>
                            {selectedItem?.feature && (
                                <div className={`text-white px-[8px] mb-3 py-[4px] rounded-md font-plusjakarta font-extrabold text-[11px]
                            ${selectedItem.feature === "Instant booking" ? "bg-[#001B48]" : "bg-[#C3974C]"}`}>
                                    {selectedItem?.feature}
                                </div>
                            )}
                        </div>
                        <div className="flex gap-2 items-center">
                            {item?.arrays?.map((item, index) => (
                                <div key={index} className="flex items-center cursor-pointer gap-2 border border-[#E8E8E8] rounded-md bg-white py-[5px] px-[8px]">
                                    <item.icon className="text-[#B0B0B0]" />
                                    <p className='font-plusjakarta font-medium text-[10px] text-[#6D6D6D]'>{item.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='flex gap-5 mt-[24px] relative'>
                        <div className='w-[75%] h-full'>
                            <Gallery />
                            <About data={selectedItem as { id: string | number; label: string; day: string; price: string; }} />
                        </div>
                        <div className={`w-[25%] h-full sticky transition-all duration-300 ${isScrolled ? "top-[5.7rem]" : "top-0"}`}>
                            <ReservationModal data={selectedItem as { id: string | number; label: string; }} />
                        </div>
                    </div>
                </div>
            ))} */}

        </header>
    );
};

export default Hero;