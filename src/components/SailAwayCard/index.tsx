"use client"
import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { IoClose } from "react-icons/io5";

const SailAwayCard: React.FC = () => {
  const router = useRouter();

  const handleClose = () => {
    router.back(); 
  };

  return (
    <div className="relative h-full w-full">
      <Image src="/images/Auth/sailaway.svg" alt="img" width={0} height={917} className="w-full" />
      <IoClose className="text-[#1C274C] text-[24px] cursor-pointer absolute right-8 top-2" onClick={handleClose} />
    </div>
  );
};

export default SailAwayCard;
