"use client";
import React, { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Input from "@/common/Input";
import GoogleButton from "@/common/GoogleButton";
import Button from "@/common/Button";
import User from "@/icons/User";
import MailBox from "@/icons/MailBox";
import Lock from "@/icons/Lock";

interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}

const SignupForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
    });

    const [errors, setErrors] = useState<FormData>({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
    });

    const router = useRouter();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        if (name in formData) {
            // Update form data
            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));

            // Clear errors for the respective field if the value becomes valid
            setErrors((prev) => ({
                ...prev,
                [name]: value ? "" : prev[name as keyof FormData], // Clear error if value is entered
            }));
        }
    };

    const validateForm = () => {
        let isValid = true;
        const newErrors: FormData = {
            firstName: "",
            lastName: "",
            email: "",
            password: "",
        };

        if (!formData.firstName.trim()) {
            newErrors.firstName = "First Name is required";
            isValid = false;
        }
        if (!formData.lastName.trim()) {
            newErrors.lastName = "Last Name is required";
            isValid = false;
        }
        if (!formData.email) {
            newErrors.email = "Email is required";
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
            isValid = false;
        }
        if (!formData.password) {
            newErrors.password = "Password is required";
            isValid = false;
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters long";
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleForm = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validateForm()) return;

        // Store user info in localStorage
        localStorage.setItem(
            "user",
            JSON.stringify({
                email: formData.email,
                password: formData.password,
                firstName: formData.firstName,
                lastName: formData.lastName,
            })
        );
        router.push("/addDetails");
    };

    return (
        <form onSubmit={handleForm} className="space-y-3">
            <div className="space-y-2">
            <h2 className="text-[#1E1E1E] text-[19px] font-bold font-plusjakarta">Anchor Your Dreams</h2>
            <p className="font-plusjakarta font-medium text-[14px] text-[#1E1E1E]">Join a world of endless adventures — book your dream yacht or list your own and let the journey begin!</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="" className="text-[#012A50] font-plusjakarta font-bold text-[14px] mb-[10px] block">First name</label>
                    <Input
                        type="text"
                        icon={<User />}
                        placeholder="First Name"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={`${errors.firstName ? "border-red" : ""}`}
                    />
                    {errors.firstName && <p className="text-red text-sm">{errors.firstName}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="" className="text-[#012A50] font-plusjakarta font-bold text-[14px] mb-[10px] block">Last name</label>
                    <Input
                        type="text"
                        icon={<User />}
                        placeholder="Last Name"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={`${errors.lastName ? "border-red" : ""}`}
                    />
                    {errors.lastName && <p className="text-red text-sm">{errors.lastName}</p>}
                </div>
            </div>
            <div className="space-y-2">
                <label htmlFor="" className="text-[#012A50] font-plusjakarta font-bold text-[14px] mb-[10px] block">Email</label>
                <Input
                    type="email"
                    icon={<MailBox />}
                    placeholder="Your email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`${errors.email ? "border-red" : ""}`}
                />
                {errors.email && <p className="text-red text-sm">{errors.email}</p>}
            </div>
            <div className="space-y-2">
                <label htmlFor="" className="text-[#012A50] font-plusjakarta font-bold text-[14px] mb-[10px] block">Password</label>
                <Input
                    type="password"
                    icon={<Lock />}
                    placeholder="Enter password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className={`${errors.password ? "border-red" : ""}`}
                />
                {errors.password && <p className="text-red text-sm">{errors.password}</p>}
            </div>
            <label className="flex items-center gap-2 cursor-pointer text-[13px] text-[#888888] font-normal font-plusjakarta w-fit">
                <input
                    type="checkbox"
                    className="w-[14px] h-[14px] appearance-none cursor-pointer rounded-sm border border-[#888888] checked:bg-[#001B48] checked:border-[#001B48] checked:after:content-['✓'] after:text-white after:text-[10px] after:flex after:items-center after:justify-center"
                />
                <span>
                    I agree to the <span className="font-extrabold underline">Terms and Conditions</span>
                </span>
            </label>
            <Button type="submit">Create Account</Button>
            <div className="flex justify-between items-center gap-3">
                <div className="bg-[#1E1E1E] w-full h-[0.2rem] rounded-lg" />
                <p className="text-[#1E1E1E] font-plusjakarta font-semibold text-[16px]">Or</p>
                <div className="bg-[#1E1E1E] w-full h-[0.2rem] rounded-lg" />
            </div>
            <div className="mx-[90px]">
            <GoogleButton />
            </div>
        </form>
    );
};

export default SignupForm;
