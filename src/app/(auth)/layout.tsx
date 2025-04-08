import React, { ReactNode } from "react";
import Link from "next/link";
import SailAwayCard from "@/components/SailAwayCard";

interface Props {
    children: ReactNode;
}

const AuthLayout: React.FC<Props> = ({ children }) => {
    return (
        <div className="max-w-7xl py-10 2xl:py-8 mx-auto flex gap-20 sm:px-4 h-screen">
            <div className="w-full sm:w-[500px] sm:mx-auto xl:w-full px-4 space-y-6">
                <div
                    className=" bg-white w-full py-7 px-6 sm:px-12 sm:py-9 space-y-4"
                >
                    <h2 className="text-[#012A50] font-extrabold text-[40px] font-plusjakarta">SailAway Charters</h2>
                    {children}
                </div>
                <div className="flex justify-between items-center">
                    <p className="font-plusjakarta text-[14px] font-semibold text-[#1E1E1E]">
                        Are you new?{" "}
                        <Link
                            href=""
                            className="text-[#1E1E1E] underline text-[16px] font-plusjakarta"
                        >
                            Create An Account
                        </Link>{" "}
                    </p>
                    <div>
                        <Link
                            href=""
                            className="text-[#454545] underline text-[14px]"
                        >
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </div>
            <div className="hidden xl:block w-full">
                <SailAwayCard />
            </div>
        </div>
    );
};

export default AuthLayout;