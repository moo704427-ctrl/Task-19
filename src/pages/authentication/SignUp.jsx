import { Link } from "react-router-dom";
import HeroAuthSection from "../../components/HeroAuthSection";
import RegisterwithGoogleOrFacebook from "../../components/RegisterwithGoogleOrFacebook";
import BtnAuth from "../../components/BtnAuth";

export default function SignUp() {
    return (
        <>
            <HeroAuthSection />

            <main className="flex items-center justify-center flex-col gap-10 mt-15">
                <form className="w-[90%] lg:w-[36%] md:w-[50%] flex items-center justify-center flex-col gap-10">
                    <div className="inputs w-full">
                        <div className="name-inputs w-full flex items-center justify-center gap-4 mb-4">
                            <div className="first-name flex items-center flex-col gap-2 w-full">
                                <label
                                    htmlFor="first-name"
                                    className="text-start w-full font-semibold text-[18px] leading-[100%]">
                                    First Name
                                </label>
                                <input
                                    type="text"
                                    id="first-name"
                                    placeholder="Mohamed"
                                    className="w-full placeholder:text-[#22222280] p-4 rounded-lg border border-solid border-[#22222233] outline-0 font-normal text-[16px] leading-5.5"
                                />
                            </div>

                            <div className="last-name flex items-center flex-col gap-2 w-full">
                                <label
                                    htmlFor="last-name"
                                    className="text-start w-full font-semibold text-[18px] leading-[100%]">
                                    Last Name
                                </label>
                                <input
                                    type="text"
                                    id="last-name"
                                    placeholder="Eslam"
                                    className="w-full placeholder:text-[#22222280] p-4 rounded-lg border border-solid border-[#22222233] outline-0 font-normal text-[16px] leading-5.5"
                                />
                            </div>
                        </div>

                        <div className="input-email flex items-center flex-col gap-2 w-full">
                            <label
                                htmlFor="email"
                                className="text-start w-full font-semibold text-[18px] leading-[100%]">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                placeholder="example@gmail.com"
                                className="w-full placeholder:text-[#22222280] p-4 rounded-lg border border-solid border-[#22222233] outline-0 font-normal text-[16px] leading-5.5"
                            />
                        </div>

                        <div className="input-password flex items-center flex-col gap-2 mt-6">
                            <label
                                htmlFor="password"
                                className="text-start w-full font-semibold text-[18px] leading-[100%]">
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                placeholder="Enter Password"
                                className="w-full placeholder:text-[#22222280] p-4 rounded-lg border border-solid border-[#22222233] outline-0 font-normal text-[16px] leading-5.5"
                            />
                        </div>

                        <div className="input-confirm-password flex items-center flex-col gap-2 mt-6">
                            <label
                                htmlFor="confirm-password"
                                className="text-start w-full font-semibold text-[18px] leading-[100%]">
                                Confirm password
                            </label>
                            <input
                                type="password"
                                id="confirm-password"
                                placeholder="Confirm Password"
                                className="w-full placeholder:text-[#22222280] p-4 rounded-lg border border-solid border-[#22222233] outline-0 font-normal text-[16px] leading-5.5"
                            />
                        </div>

                        <div className="agree flex items-center justify-between mt-4">
                            <div className="agree-checkbox flex items-center justify-center gap-2">
                                <input
                                    type="checkbox"
                                    id="checkbox"
                                    className="checkbox text-[#D9176C] border border-solid border-[#22222233] rounded-lg"
                                />
                                <label htmlFor="checkbox" className="font-normal text-[12px] leading-5">
                                    Agree with <span className="text-[#D9176C]">Terms & Conditions</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <BtnAuth btnMsg="Sign Up" />

                    <h4 className="font-normal text-[16px] leading-5.5">
                        Already have an account?{" "}
                        <Link to="/login" className="text-[#D9176C] font-semibold">
                            Log In
                        </Link>
                    </h4>
                </form>

                <RegisterwithGoogleOrFacebook />
            </main>
        </>
    );
}
