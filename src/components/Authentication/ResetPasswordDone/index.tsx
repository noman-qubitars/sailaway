"use client";
import React, { FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Button from "@/common/Button";

const ResetPasswordDoneForm: React.FC = () => {
    const router = useRouter();

    const handleForm = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        router.push("/signin");
    };

    return (
        <div>
            <form onSubmit={handleForm} className="space-y-16">
                <div className="space-y-4">
                    <h2 className="text-[#1E1E1E] text-[19px] font-bold font-plusjakarta">Anchor Your Dreams</h2>
                    <div className="flex justify-center">
                        <Image src="/images/Auth/done.svg" alt="img" width={120} height={115} />
                    </div>
                    <h2 className="text-[#012A50] text-[24px] font-bold font-plusjakarta">
                        Congratulations! Password Reset.
                    </h2>
                    <p className="text-[14px] font-medium text-[#888888] font-plusjakarta">
                        Your password has been successfully reset! You&apos;re all set to continue your journey.
                    </p>
                    <Button type="submit">Back to Login</Button>
                </div>
            </form>
        </div>
    );
};

export default ResetPasswordDoneForm;