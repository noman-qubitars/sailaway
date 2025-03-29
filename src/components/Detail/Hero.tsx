"use client";

import { BodyData, BodyHeaderData } from '@/data/Explore';
import { DetailData } from '@/data/Detail';
import Image from 'next/image';

const Hero = ({ id }: { id: string | number }) => {

    const selectedItem = BodyData.find((item) => String(item.id) === String(id));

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
                <p className="font-plusjakarta text-[#012A50] font-normal text-[13px]">{selectedItem?.label}</p>
            </div>
            {DetailData.map((item, index) => (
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
                    <div className='flex gap-2 mt-[24px]'>
                        <div className='w-[75%] grid grid-cols-5 gap-2'>
                            {/* First ID takes up 2 columns */}
                            {item?.arrayi?.slice(0, 1).map((arrayItem, index) => (
                                <div key={index} className="col-span-2 row-span-2">
                                    <Image
                                        src={arrayItem.img as string}
                                        alt="main-img"
                                        className="rounded-xl h-full w-full cursor-pointer"
                                        width={387}
                                        height={313}
                                    />
                                </div>
                            ))}

                            {/* Second & Third ID share column 3 */}
                            <div className="col-span-1 grid grid-rows-2 gap-2">
                                {item?.arrayi?.slice(1, 3).map((arrayItem, index) => (
                                    <div key={index} className="row-span-1">
                                        <Image
                                            src={arrayItem.img as string}
                                            alt={`img-${index}`}
                                            className="rounded-lg w-full h-full cursor-pointer"
                                            width={200}
                                            height={210}
                                        />
                                    </div>
                                ))}
                            </div>

                            {/* Fourth & Fifth ID share column 4 */}
                            <div className="col-span-1 grid grid-rows-2 gap-2">
                                {item?.arrayi?.slice(3, 5).map((arrayItem, index) => (
                                    <div key={index} className="row-span-1">
                                        <Image
                                            src={arrayItem.img as string}
                                            alt={`img-${index}`}
                                            className="rounded-lg w-full h-full cursor-pointer"
                                            width={200}
                                            height={210}
                                        />
                                    </div>
                                ))}
                            </div>

                            {/* Remaining IDs use column 5 */}
                            <div className="col-span-1 grid grid-rows-3 gap-2">
                                {item?.arrayi?.slice(5, 9).map((arrayItem, index) => (
                                    <div key={index} className="row-span-1">
                                        <Image
                                            src={arrayItem.img as string}
                                            alt={`img-${index}`}
                                            className="rounded-lg cursor-pointer"
                                            width={100}
                                            height={81}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className='w-[25%] border border-[#D1D1D1] rounded-md bg-white shadow-md'>
                            <div className='bg-gradient-to-r from-[#022252] to-[#013D70] px-[10px] rounded-tl-md rounded-tr-md py-[22px] font-plusjakarta font-extrabold text-[16px] text-white'>
                                {item.reservation}
                            </div>
                        </div>
                    </div>
                </div>
            ))}

        </header>
    );
};

export default Hero;
