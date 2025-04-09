"use client";

import Input from "@/common/Input";
import { useRouter } from "next/navigation";
import Button from "@/common/Button";
import MailBox from "@/icons/MailBox";
import { useFormik } from "formik";
import * as Yup from "yup";

const ForgetPasswordForm: React.FC = () => {
    const router = useRouter();

    const validationSchema = Yup.object({
        email: Yup.string()
            .email("Invalid email address")
            .required("Email is required"),
    });

    const formik = useFormik({
        initialValues: {
            email: "",
        },
        validationSchema: validationSchema,
        onSubmit: (values) => {
            router.push("/otpVerification");
        },
    });

    return (
        <form onSubmit={formik.handleSubmit} className="space-y-5">
            <div className="flex flex-col gap-4">
                <h2 className="text-[#1E1E1E] text-[19px] font-bold font-plusjakarta">Anchor Your Dreams</h2>
                <h1 className="text-[#012A50] font-bold text-[24px] font-plusjakarta max-w-sm">Lost at Sea? Reset Your Password!</h1>
                <p className="text-[14px] font-medium text-[#888888] font-plusjakarta">
                    Don&apos;t worry! Enter your email below, and we&apos;ll send you a link to reset your password and get back to sailing in no time.
                </p>
            </div>
            <div className="space-y-5">
                <div className="space-y-2">
                    <label htmlFor="" className="text-[#012A50] font-plusjakarta font-bold text-[14px] mb-[15px] block">Email</label>
                    <Input
                        name="email"
                        type="email"
                        icon={<MailBox />}
                        placeholder="Your email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.email && !!formik.errors.email}
                    />
                    {formik.touched.email && formik.errors.email && (<p className="text-[#FF4234] text-sm">{formik.errors.email}</p>)}
                </div>
                <Button type="submit">Next</Button>
                <p className="text-[14px] font-medium text-[#B0B0B0]">
                    If you don&apos;t receive the email within a minute, please check your
                    spam folder or try again.
                </p>
            </div>

        </form>
    );
};

export default ForgetPasswordForm;