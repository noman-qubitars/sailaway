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
                    <div className='flex gap-5 mt-[24px]'>
                        <div className='w-[75%]'>
                            <div className='flex flex-col justify-between h-[30rem]'>
                                <div className='grid grid-cols-5 gap-2'>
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
                                <div>
                                    <div className='flex justify-between items-center'>
                                        <p className='text-[#007ADB] font-extrabold text-[19px] font-plusjakarta'>{item.luxury}</p>
                                        <div className='flex items-center gap-1'>
                                            {item.icon && <item.icon className="text-[#012A50]" />}
                                            <p className="text-[#012A50] font-plusjakarta font-extrabold text-[16px]">{item.location}</p>
                                        </div>
                                    </div>
                                    <div className='mt-[12px] flex justify-between items-start'>
                                        <div className="flex items-center gap-2" >
                                            {item.arrayft?.map((ft) => (
                                                <div
                                                    key={ft.id}
                                                    className="flex items-center border border-[#E8E8E8] bg-white py-[10px] px-[16px] rounded-md"
                                                    style={{ boxShadow: "0px 4px 24px 0px #B5B5B540" }}
                                                >
                                                    {ft.img && (
                                                        <Image src={ft.img} alt={ft.label as string} width={16} height={16} />
                                                    )}
                                                    {ft.icon && <ft.icon className="text-[#122B3F] text-[16px]" />}
                                                    <span className="ml-1 font-normal text-[12px] text-[#1A2C37] font-plusjakarta">{ft.label}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <div className='flex items-center gap-1 pr-[40px]'>
                                            <div className='flex items-center gap-1'>
                                                {item.arraystar.map((star, index) => (
                                                    <Image key={index} src={star.img} alt="img" width={10} height={10} />
                                                ))}
                                            </div>
                                            <p className='text-[#1E1E1E] font-normal text-[13px] font-plusjakarta'>{item.per}</p>
                                            <p className='text-[#888888] font-plusjakarta font-normal text-[11px]'>{item.review}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 mt-[12px]">
                                        {item.arraysk.map((ft) => (
                                            <div
                                                key={ft.id}
                                                className="flex items-center gap-1 border border-[#E8E8E8] bg-white py-[5px] px-[8px] rounded-md"
                                            >
                                                <Image src={ft.img} alt={ft.label as string} width={10} height={12} />
                                                <p className="font-medium text-[10px] text-[#6D6D6D] font-plusjakarta">{ft.label}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='w-[25%] border border-[#D1D1D1] rounded-md bg-white shadow-md'>
                            <div className='relative bg-gradient-to-r from-[#022252] to-[#013D70] rounded-tl-lg rounded-tr-lg py-[22px] font-plusjakarta font-extrabold text-[16px] text-white'>
                                <p className='px-[10px]'>{item.reservation}</p>
                                <Image src="/images/Detail/reservation.png" alt="footer" width={36} height={36} className="absolute bottom-[10px] right-[30px]" />
                                <Image src="/images/footer.svg" alt="footer" width={0} height={82} className="w-full absolute bottom-0" />
                                <Image src="/images/footer-one.svg" alt="footer" width={0} height={82} className="w-full absolute bottom-0" />
                            </div>
                            <div className='py-[14px] px-[10px]'>
                                <div className='flex justify-between items-center'>
                                    <p className='text-[#0061B1] font-extrabold text-[19px] font-plusjakarta'>{selectedItem?.label}</p>
                                    <div className='flex items-center gap-1'>
                                        <Image src={item.imgstar} alt='img' width={10} height={10} />
                                        <p className='text-[#1E1E1E] font-normal text-[13px] font-plusjakarta'>{item.per}</p>
                                    </div>
                                </div>
                                <div className='flex items-center gap-1 mt-[12px]'>
                                    {item.icon && <item.icon className="text-[#012A50]" />}
                                    <p className="text-[#012A50] font-plusjakarta font-normal text-[13px]">{item.location}</p>
                                </div>
                                <div className='flex items-center gap-1 mt-[15px]'>
                                    {item.iconc && <item.iconc className="text-[#012A50]" />}
                                    <p className="text-[#012A50] font-plusjakarta font-bold text-[13px]">{item.date}</p>
                                </div>
                                <div className='border border-[#D1D1D1] rounded-md mt-[16px] px-[12px] py-[12px] flex justify-between'>
                                    <div className='flex items-center gap-1'>
                                        <p className='text-[#012A50] font-bold font-plusjakarta text-[13px]'>{item.from}</p>
                                    </div>
                                    <div className='flex items-center gap-1'>
                                        <p className='text-[#012A50] font-bold font-plusjakarta text-[13px]'>{item.to}</p>
                                    </div>
                                </div>
                                <div className='flex items-center flex-col mt-[24px]'>
                                    <button className='px-[24px] py-[8px] cursor-pointer text-white rounded-full font-extrabold text-[16px] bg-[#001B48]'>{item.btn}</button>
                                    <p className='mt-[8px] font-plusjakarta font-medium text-[13px] text-[#B0B0B0]'>{item.or}</p>
                                    <button className='border border-[#012A50] mt-[8px] cursor-pointer rounded-full px-[24px] py-[8px] text-[#012A50] font-extrabold text-[16px] font-plusjakarta'>
                                        {item.btnb}
                                    </button>
                                </div>
                                <p className='font-plusjakarta mt-[8px] font-medium text-[11px] text-[#1E1E1E] pb-[16px] border-b border-[#D1D1D1]'>{item.desp}</p>
                                <div className='flex justify-between items-center mt-[16px]'>
                                    <div className='flex items-center gap-1'>
                                        <Image src={item.img} alt='img' width={12} height={8} />
                                        <p className='text-[#1E1E1E] font-normal text-[13px] font-plusjakarta'>{item.list}</p>
                                    </div>
                                    <div className='flex items-center gap-1'>
                                        {item.iconh && <item.iconh className="text-[#0063FF]" />}
                                        <p className='text-[#0063FF] text-[13px] font-normal font-plusjakarta'>{item.wishlist}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}

        </header>
    );
};

export default Hero;