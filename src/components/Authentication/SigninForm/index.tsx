"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Input from "@/common/Input";
import { useFormik } from "formik";
import * as Yup from "yup";
import MailBox from "@/icons/MailBox";
import Lock from "@/icons/Lock";
import Button from "@/common/Button";
import GoogleButton from "@/common/GoogleButton";


const SigninForm: React.FC = () => {
    const router = useRouter();

    const validationSchema = Yup.object({
        email: Yup.string()
            .email("Invalid email address")
            .required("Email is required"),
        password: Yup.string()
            .min(8, "Password must be at least 8 characters")
            .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
            .matches(/[a-z]/, "Password must contain at least one lowercase letter")
            .required("Password is required"),
    });

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema: validationSchema,
        onSubmit: (values) => {
            router.push("/");
        },
    });

    return (
        <form onSubmit={formik.handleSubmit} className="space-y-2">
            <h2 className="text-[#1E1E1E] text-[19px] font-bold font-plusjakarta">Anchor Your Dreams</h2>
            <p className="font-plusjakarta font-medium text-[14px] text-[#1E1E1E]">Join a world of endless adventures — book your dream yacht or list your own and let the journey begin!</p>
            {/* {error && <p className="text-red text-sm">{error}</p>} */}
            <div className="space-y-1">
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
            <div className="space-y-1">
                <label htmlFor="" className="text-[#012A50] font-plusjakarta font-bold text-[14px] mb-[15px] block">Password</label>
                <Input
                    name="password"
                    type="password"
                    icon={<Lock />}
                    placeholder="Enter password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.password && !!formik.errors.password}
                />
                {formik.touched.password && formik.errors.password && (<p className="text-[#FF4234] text-sm">{formik.errors.password}</p>)}
            </div>
            <div className="flex justify-between items-center mt-4 mb-3">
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
            <div className="mx-[90px]">
                <GoogleButton />
            </div>
        </form>
    );
};

export default SigninForm;