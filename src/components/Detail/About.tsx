"use client";

import { useState } from 'react';
import { BodyData } from '@/data/Explore';
import { DetailbtnData } from '@/data/Detail';
import Description from './Description';
import Amenities from './Amenities';

const About = ({ id }: { id: string | number }) => {

    const selectedItem = BodyData.find((item) => String(item.id) === String(id));
    const initialActiveIndices = DetailbtnData.reduce((acc, item) => {
        acc[item.id] = 0; // Set first button as active
        return acc;
    }, {} as { [key: number]: number });

    const [activeIndices, setActiveIndices] = useState<{ [key: number]: number }>(initialActiveIndices);

    const handleClick = (parentId: number, buttonIndex: number) => {
        setActiveIndices((prev) => ({ ...prev, [parentId]: buttonIndex }));
    };

    return (
        <div className="max-w-7xl mx-auto px-6 pb-4 sm:pb-6">
            <div className='flex gap-5'>
                <div className='w-[75%]'>
                    {DetailbtnData.map((item) => (
                        <div key={item.id}>
                            <div className="flex gap-2 items-center">
                                {item.arraybtn.map((buttonItem, buttonIndex) => (
                                    <button
                                        key={buttonIndex}
                                        onClick={() => handleClick(item.id, buttonIndex)}
                                        className={`py-[8px] px-[8px] font-plusjakarta font-bold text-[16px] cursor-pointer 
                                        ${activeIndices[item.id] === buttonIndex
                                                ? "border-b-2 border-[#012A50] text-[#012A50]" 
                                                : "text-[#6D6D6D]"
                                            }`}
                                    >
                                        {buttonItem.label}
                                    </button>
                                ))}
                            </div>

                            {/* Conditional rendering of components */}
                            {activeIndices[item.id] === 0 && <Description data={selectedItem as { id: string | number; label: string; day: string; price: string;}} />}
                            {activeIndices[item.id] === 1 && <Amenities />}
                            {/* {activeIndices[item.id] === 2 && <Add />} */}
                            {/* {activeIndices[item.id] === 3 && <Good />} */}
                            {/* {activeIndices[item.id] === 4 && <Location />} */}
                            {/* {activeIndices[item.id] === 5 && <FAQ />} */}
                            {/* {activeIndices[item.id] === 6 && <Review />} */}
                            {/* {activeIndices[item.id] === 7 && <Availability />} */}
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default About;