"use client";

import { useState } from 'react';
import { BodyData } from '@/data/Explore';
import { DetailbtnData } from '@/data/Detail';
import Image from 'next/image';

const About = ({ id }: { id: string | number }) => {

    const selectedItem = BodyData.find((item) => String(item.id) === String(id));
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className="max-w-7xl mx-auto px-6 pb-4 sm:pb-6">
            <div className='flex gap-5'>
                <div className='w-[75%]'>
                    {DetailbtnData.map((item, index) => (
                        <div key={index}>
                            <div className="flex gap-2 items-center">
                                {item.arraybtn.map((item, index) => (
                                    <button key={index} onClick={() => setActiveIndex(index)}
                                        className={`py-[8px] px-[8px] font-plusjakarta font-bold text-[16px] cursor-pointer 
                                        ${activeIndex === index ? "border-b border-[#012A50] text-[#012A50]" : "text-[#6D6D6D]"
                                            }`}>
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                            {item.desp[activeIndex] && (
                                <div className='mt-[25px]'>
                                    <div className='flex items-center gap-1'>
                                        <Image
                                            src={item.desp[activeIndex].img}
                                            alt="icon"
                                            width={20}
                                            height={22}
                                        />
                                        <p className="font-plusjakarta font-extrabold text-[19px] text-[#C3974C]">
                                            {item.desp[activeIndex].label}
                                        </p>
                                    </div>
                                    <p className="font-plusjakarta font-normal text-[#1E1E1E] text-[16px] mt-[12px]">
                                        {item.desp[activeIndex].desp.split("{label}")[0]}
                                        <span className="font-bold">
                                            {selectedItem?.label}
                                        </span>
                                        {item.desp[activeIndex].desp.split("{label}")[1]}
                                        <span className="font-bold">
                                            {item.desp[activeIndex].boldText}
                                        </span>
                                    </p>
                                    <p className="font-plusjakarta font-normal text-[#1E1E1E] text-[16px] mt-[12px]">
                                        {item.desp[activeIndex].despt?.split("{label}")[0]}
                                        <span className="font-bold">
                                            {selectedItem?.label}
                                        </span>
                                        {item.desp[activeIndex].despt?.split("{label}")[1]}
                                    </p>
                                    <p className="font-plusjakarta font-bold text-[#1E1E1E] text-[16px] mt-[12px] pb-[16px] border-b border-[#B0B0B0]">
                                        {item.desp[activeIndex].ready}
                                    </p>
                                    <div className='flex items-center gap-2 mt-[16px]'>
                                        <Image src={item.desp[activeIndex].imgA as string} alt='img' width={21} height={23} />
                                        <p className='text-[#001B48] font-extrabold text-[19px] font-plusjakarta'>{item.desp[activeIndex].amenities}</p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-[12px]">
                                        {item.desp[activeIndex].amen?.map((category, index) => (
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
                                    {activeIndex < item.desp.length && item.desp?.[activeIndex]?.btn && (
                                        <div className='border-b border-[#B0B0B0]'>
                                            <button className='mb-[16px]  px-[16px] py-[8px] mt-[16px] cursor-pointer text-[#012A50] font-extrabold text-[13px] font-plusjakarta border border-[#012A50] rounded-full'>
                                                {item.desp[activeIndex].btn}
                                            </button>
                                        </div>
                                    )}
                                    {activeIndex < item.desp.length && item.desp?.[activeIndex]?.imgAdd && (
                                        <div className='flex items-center gap-2 my-[16px]'>
                                            <Image src={item.desp[activeIndex].imgAdd} alt="" width={18} height={18} />
                                            <p className='text-[#001B48] font-extrabold text-[19px] font-plusjakarta'>{item.desp[activeIndex].add}</p>
                                        </div>
                                    )}
                                    <div className='space-y-3'>
                                        {activeIndex < item.desp.length && Array.isArray(item.desp?.[activeIndex]?.jacuzzi) &&
                                            item.desp[activeIndex].jacuzzi.map((category, index) => (
                                                <div key={index} className='flex items-center gap-2'>
                                                    <Image src={category.img as string} alt='img' width={10} height={10} />
                                                    <p className='text-[#1E1E1E] font-normal text-[13px] font-plusjakarta'>{category.label}</p>
                                                </div>
                                            ))
                                        }
                                    </div>
                                    {activeIndex < item.desp.length && item.desp?.[activeIndex]?.btnv && (
                                        <div className='border-b border-[#B0B0B0]'>
                                            <button className='mb-[16px]  px-[16px] py-[8px] mt-[16px] cursor-pointer text-[#012A50] font-extrabold text-[13px] font-plusjakarta border border-[#012A50] rounded-full'>
                                                {item.desp[activeIndex].btnv}
                                            </button>
                                        </div>
                                    )}
                                    <div className="grid grid-cols-2 gap-8 mt-[16px]">
                                        {activeIndex < item.desp.length &&
                                            Array.isArray(item.desp?.[activeIndex]?.watch) &&
                                            item.desp[activeIndex].watch.map((category, index) => (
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
                                                            <span className="font-bold">{selectedItem?.label}</span>
                                                            {category.title.split("{label}")[1]}
                                                        </p>
                                                    )}
                                                </div>
                                            ))}
                                    </div>
                                    <div className='mt-[16px]'>
                                        {activeIndex < item.desp.length && item.desp?.[activeIndex]?.imgg && (
                                            <div className='flex items-center gap-1'>
                                                <Image src={item.desp[activeIndex].imgg} alt='img' width={24} height={24} />
                                                <p className='text-[#C3974C] font-plusjakarta font-extrabold text-[19px]'>{item.desp[activeIndex].good}</p>
                                            </div>
                                        )}
                                    </div>
                                    <div className="space-y-4 mt-[16px]">
                                        {activeIndex < item.desp.length &&
                                            Array.isArray(item.desp?.[activeIndex]?.gooda) &&
                                            item.desp[activeIndex].gooda.map((category, index) => (
                                                <div key={index} className="grid grid-cols-2 gap-4">
                                                    <p className="font-bold text-[#012A50]">{category.title}</p>
                                                    <div className="space-y-1">
                                                        {(category.detail ?? []).map((detail, idx) => (
                                                            <p key={idx} className="text-[#1E1E1E]">{detail}</p>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default About;