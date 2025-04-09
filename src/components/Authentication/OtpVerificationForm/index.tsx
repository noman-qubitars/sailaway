"use client";
import React, { useState, FormEvent, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Button from "@/common/Button";

const OtpVerificationForm: React.FC = () => {
    const router = useRouter();

    // State to store OTP input values
    const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    // Handle OTP input change
    const handleOtpChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
        const value = e.target.value;

        // Allow only one character input
        if (value.length <= 1 && /^[0-9]*$/.test(value)) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);

            // Move to next input field
            if (value && index < otp.length - 1) {
                (document.getElementById(`otp-input-${index + 1}`) as HTMLInputElement)?.focus();
            }
        }
    };

    // Handle input focus for backspace
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === "Backspace" && !otp[index]) {
            if (index > 0) {
                (document.getElementById(`otp-input-${index - 1}`) as HTMLInputElement)?.focus();
            }
        }
    };

    // Handle form submission
    const handleForm = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null); // Clear previous error

        // Validate OTP
        if (otp.some(value => value === "")) {
            setError("Please enter all OTP digits.");
            return;
        }

        setIsSubmitting(true);

        // Implement OTP validation logic here (API call)
        const otpString = otp.join("");
        const isValidOtp = await validateOtp(otpString); // Replace with your validation logic

        if (isValidOtp) {
            router.push("/resetPassword"); // Redirect on success
        } else {
            setError("Invalid OTP. Please try again.");
            resetOtpInputs(); // Reset inputs on invalid OTP
        }

        setIsSubmitting(false);
    };

    // Mock function for OTP validation (replace with your API call)
    const validateOtp = async (otp: string) => {
        // Simulating an API call with a delay
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return otp === "1234"; // Example: Valid OTP is "1234"
    };

    // Function to reset OTP inputs
    const resetOtpInputs = () => {
        setOtp(["", "", "", ""]);
        // Focus on the first input after resetting
        (document.getElementById("otp-input-0") as HTMLInputElement)?.focus();
    };

    // Resend OTP function
    const handleResendOtp = () => {
        // Add logic to resend the OTP
        console.log("Resending OTP...");
        resetOtpInputs(); // Clear the OTP inputs
        setError(null);
        // Add any additional logic for resending OTP (like API call)
    };

    return (
        <form onSubmit={handleForm} className="space-y-5">
            <div className="flex flex-col gap-4">
                <h2 className="text-[#1E1E1E] text-[19px] font-bold font-plusjakarta">Anchor Your Dreams</h2>
                <h2 className="text-[#012A50] text-[24px] font-bold font-plusjakarta">
                    OTP Verification
                </h2>
                <p className="text-[14px] font-normal text-[#888888] font-plusjakarta">
                    Enter the one-time password (OTP) sent to your email to complete your verification. This ensures a secure and seamless experience on our platform.
                </p>
            </div>

            {error && <p className="text-red-500 text-center">{error}</p>}
            <label htmlFor="" className="text-[#012A50] font-plusjakarta font-bold text-[14px] mb-[15px] block">Enter OTP</label>
            <div className="space-y-3 sm:px-6 xl:px-16">
                <div className="flex justify-center gap-3 sm:gap-4">
                    {otp.map((value, index) => (
                        <input
                            key={index}
                            id={`otp-input-${index}`}
                            type="text"
                            maxLength={1}
                            value={value}
                            onChange={(e) => handleOtpChange(e, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            className="w-11 h-11 sm:w-[46px] sm:h-[46px] text-center text-3xl shadow-lg text-[#1E1E1E] font-medium border border-[#E7E7E7] rounded-lg outline-none font-plusjakarta"
                            style={{ boxShadow: "0px 1px 2px 0px #1018280D" }}
                            autoFocus={index === 0} // Focus on the first input
                        />
                    ))}
                </div>
                <p className="text-center text-[14px] font-semibold text-[#B0B0B0] font-plusjakarta">
                    Didn&apos;t receive OTP?{" "}{" "}
                    <button type="button" onClick={handleResendOtp} className="text-[#009AFF] underline cursor-pointer">
                        Resend OTP
                    </button>{" "}
                </p>
            </div>
            <div className="flex flex-col gap-3">
                <Button
                    type="submit"
                    className={`w-full ${isSubmitting ? "bg-[#009AFF]" : "bg-[#001B48]"}`}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Sending..." : "Next"}
                </Button>
                <p className="text-[14px] font-medium text-[#B0B0B0]">
                    If you don&apos;t receive the email within a minute, please check your
                    spam folder or try again.
                </p>
            </div>
        </form>
    );
};

export default OtpVerificationForm;