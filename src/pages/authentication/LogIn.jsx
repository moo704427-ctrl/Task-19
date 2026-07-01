import { Link } from "react-router-dom";
import HeroAuthSection from "../../components/HeroAuthSection";
import RegisterwithGoogleOrFacebook from "../../components/RegisterwithGoogleOrFacebook";
import BtnAuth from "../../components/BtnAuth";

export default function LogIn() {
    // const navigate = useNavigate();

    return (
        <>
            <HeroAuthSection />

            <main className="flex items-center justify-center flex-col gap-10 mt-15">
                <form className="w-[90%] lg:w-[36%] md:w-[50%] flex items-center justify-center flex-col gap-10">
                    <h3 className="text-[#D9176C] font-semibold text-[16px] leading-5.5">Welcome Back!</h3>

                    <div className="inputs w-full">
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

                        <div className="remember-forget flex items-center justify-between mt-4">
                            <div className="remember-checkbox flex items-center justify-center gap-2">
                                <input
                                    type="checkbox"
                                    id="checkbox"
                                    className="checkbox text-[#D9176C] border border-solid border-[#22222233] rounded-lg"
                                />
                                <label htmlFor="checkbox" className="font-normal text-[16px] leading-5.5">
                                    Remember Me
                                </label>
                            </div>

                            <Link to="/forget-password" className="text-[#D9176C] font-normal text-[16px] leading-5.5">
                                Forget Password?
                            </Link>
                        </div>
                    </div>

                    <BtnAuth btnMsg="Log In" />

                    <h4 className="font-normal text-[16px] leading-5.5">
                        Don’t have an account?{" "}
                        <Link to="/signup" className="text-[#D9176C] font-semibold">
                            Sign Up
                        </Link>
                    </h4>
                </form>

                <RegisterwithGoogleOrFacebook />
            </main>
        </>
    );
}
