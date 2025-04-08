"use client";
import React, { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Input from "@/common/Input";
// import { useFormik } from "formik";
// import * as Yup from "yup";
import MailBox from "@/icons/MailBox";
import Lock from "@/icons/Lock";
import Button from "@/common/Button";
import GoogleButton from "@/common/GoogleButton";


const SigninForm: React.FC = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const router = useRouter();

    const validateForm = () => {
        let isValid = true;

        // Email validation
        if (!email) {
            setEmailError("Email is required");
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            setEmailError("Please enter a valid email address");
            isValid = false;
        } else {
            setEmailError("");
        }

        // Password validation
        if (!password) {
            setPasswordError("Password is required");
            isValid = false;
        } else {
            setPasswordError("");
        }

        return isValid;
    };

    const handleForm = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validateForm()) return;

        // Retrieve user info from localStorage
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            const { email: storedEmail, password: storedPassword, token } = JSON.parse(storedUser);

            // Check if the entered credentials match
            if (email === storedEmail && password === storedPassword) {
                // Store the authentication token in localStorage
                localStorage.setItem("authToken", token);

                // Redirect to dashboard
                router.push("/");
            } else {
                setError("Invalid email or password");
            }
        } else {
            setError("Sorry, your entered email wasn't found");
        }
    };

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        if (emailError) setEmailError(""); // Clear error if user starts typing
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
        if (passwordError) setPasswordError(""); // Clear error if user starts typing
    };

    return (
        <form onSubmit={handleForm} className="space-y-3">
            <h2 className="text-[#1E1E1E] text-[19px] font-bold font-plusjakarta">Anchor Your Dreams</h2>
            <p className="font-plusjakarta font-medium text-[14px] text-[#1E1E1E]">Join a world of endless adventures — book your dream yacht or list your own and let the journey begin!</p>

            {error && <p className="text-red text-sm">{error}</p>}

            <div className="space-y-2">
                <label htmlFor="" className="text-[#012A50] font-plusjakarta font-bold text-[14px] mb-[15px] block">Email</label>
                <Input
                    type="email"
                    icon={<MailBox />}
                    placeholder="Your email"
                    value={email}
                    onChange={handleEmailChange}
                    className={`${emailError ? "border-red" : ""}`}
                />
                {emailError && <p className="text-red text-sm">{emailError}</p>}
            </div>

            <div className="space-y-2">
                <label htmlFor="" className="text-[#012A50] font-plusjakarta font-bold text-[14px] mb-[15px] block">Password</label>
                <Input
                    type="password"
                    icon={<Lock />}
                    placeholder="Enter password"
                    value={password}
                    onChange={handlePasswordChange}
                    className={`${passwordError ? "border-red" : ""}`}
                />
                {passwordError && <p className="text-red text-sm">{passwordError}</p>}
            </div>
            <div className="flex justify-between items-center">
                <label className="flex items-center gap-2 cursor-pointer text-[13px] text-[#888888] font-normal font-plusjakarta">
                    <input
                        type="checkbox"
                        className="w-[14px] h-[14px] appearance-none cursor-pointer rounded-sm border border-[#888888] checked:bg-[#001B48] checked:border-[#001B48] checked:after:content-['✓'] after:text-white after:text-[10px] after:flex after:items-center after:justify-center"
                    />
                    Remember me
                </label>
                <Link
                    href="/forgetPassword"
                    className="text-[16px] underline font-normal text-[#009AFF] font-plusjakarta"
                >
                    Forget password?
                </Link>
            </div>
            <Button type="submit">Sign In</Button>
            <div className="flex justify-between items-center gap-3">
                <div className="bg-[#1E1E1E] w-full h-[0.2rem] rounded-lg" />
                <p className="text-[#1E1E1E] font-plusjakarta font-semibold text-[16px]">Or</p>
                <div className="bg-[#1E1E1E] w-full h-[0.2rem] rounded-lg" />
            </div>
            <div className="mx-[110px]">
                <GoogleButton />
            </div>
        </form>
    );
};

export default SigninForm;
