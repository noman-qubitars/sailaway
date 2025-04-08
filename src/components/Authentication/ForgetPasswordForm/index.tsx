"use client";
import React, { FormEvent, useState } from "react";
import Input from "@/common/Input";
import { useRouter } from "next/navigation";
import Button from "@/common/Button";
import MailBox from "@/icons/MailBox";

const ForgetPasswordForm: React.FC = () => {
    const router = useRouter();
    const [email, setEmail] = useState<string>("");
    const [error, setError] = useState<string>("");

    const validateEmail = (email: string) => {
        // Basic email regex for validation
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    const handleForm = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!validateEmail(email)) {
            setError("Please enter a valid email address.");
            return;
        }
        setError(""); // Clear any previous errors
        router.push("/otpVerification");
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        if (error) {
            setError(""); // Clear error when user starts typing
        }
    };

    return (
        <form onSubmit={handleForm} className="space-y-10">
            <div className="flex flex-col gap-4">
                <h2 className="text-[#1E1E1E] text-[19px] font-bold font-plusjakarta">Anchor Your Dreams</h2>
                <h1 className="text-[#012A50] font-bold text-[24px] font-plusjakarta max-w-sm">Lost at Sea? Reset Your Password!</h1>
                <p className="text-[14px] font-medium text-[#888888] font-plusjakarta">
                    Don&apos;t worry! Enter your email below, and we&apos;ll send you a link to reset your password and get back to sailing in no time.
                </p>
            </div>
            <div className="space-y-9">
                <div className="space-y-2">
                    <label htmlFor="" className="text-[#012A50] font-plusjakarta font-bold text-[14px] mb-[15px] block">Email</label>
                    <Input
                        type="email"
                        icon={<MailBox />}
                        placeholder="Your email"
                        value={email}
                        onChange={handleEmailChange} // Update email state and handle error
                        className={error ? "border-red" : ""}
                    />
                    {error && <p className="text-red text-sm">{error}</p>}{" "}
                    {/* Display error message */}
                </div>
                <Button type="submit">Next</Button>
            </div>
            <p className="text-[14px] font-medium text-[#B0B0B0]">
                If you don&apos;t receive the email within a minute, please check your
                spam folder or try again.
            </p>
        </form>
    );
};

export default ForgetPasswordForm;
