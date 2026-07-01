import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Link, useLocation } from "react-router-dom";
import bookIcon from "../assets/Icons/book-bookmark.png";

export default function HeaderBeforeLogIn() {
    const { pathname } = useLocation();
    const pageTitle = pathname.split("/")[1];
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <header className="w-full text-white lg:py-6 xl:px-35 md:px-12 px-10 py-3 static md:absolute z-50 top-0 left-0 md:bg-[#FFFFFF33] bg-[#3B2F4A] flex items-center justify-between">
                <div className="flex items-center gap-2 lg:gap-6">
                    <Link
                        to="/"
                        className="logo flex items-center justify-center gap-2 md:border-e md:border-solid border-[#FFFFFF4D] pe-2 lg:pe-6 border-none">
                        <img src={bookIcon} alt="Icon Book" />
                        <span className="font-normal text-[16px] leading-[100%]">Bookshop</span>
                    </Link>

                    <nav className="hidden md:block">
                        <ul className="flex items-center gap-4 lg:gap-10">
                            <li>
                                <Link
                                    to="/"
                                    className={`font-semibold text-[18px] hover:text-[#EAA451] duration-300 ${
                                        pageTitle === "" ? "text-[#EAA451]" : ""
                                    }`}>
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/books"
                                    className={`font-semibold text-[18px] hover:text-[#EAA451] duration-300 ${
                                        pageTitle === "books" ? "text-[#EAA451]" : ""
                                    }`}>
                                    Books
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/about-us"
                                    className={`font-semibold text-[18px] hover:text-[#EAA451] duration-300 ${
                                        pageTitle === "about-us" ? "text-[#EAA451]" : ""
                                    }`}>
                                    About Us
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>

                <div className="hidden md:flex items-center gap-3">
                    <Link
                        to="/login"
                        className="py-3 px-4 bg-[#D9176C] text-white rounded-lg font-semibold text-[16px] hover:bg-transparent hover:border hover:border-[#D9176C] hover:text-[#D9176C] duration-300">
                        Log In
                    </Link>

                    <Link
                        to="/signup"
                        className="py-3 px-4 bg-white text-[#D9176C] border border-[#D9176C] rounded-lg font-semibold text-[16px]">
                        Sign Up
                    </Link>
                </div>

                <button className="md:hidden text-3xl cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <HiX /> : <HiMenu />}
                </button>
            </header>

            {isMenuOpen && (
                <div className="md:hidden bg-[#3B2F4A] text-white px-6 py-6">
                    <nav>
                        <ul className="flex flex-col items-center gap-6">
                            <li>
                                <Link
                                    to="/"
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`hover:text-[#EAA451] duration-300 ease-out ${pageTitle === "" ? "text-[#EAA451]" : ""}`}>
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/books"
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`hover:text-[#EAA451] duration-300 ease-out ${pageTitle === "books" ? "text-[#EAA451]" : ""}`}>
                                    Books
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/about-us"
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`hover:text-[#EAA451] duration-300 ease-out ${pageTitle === "about-us" ? "text-[#EAA451]" : ""}`}>
                                    About Us
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    <div className="flex flex-col gap-3 mt-6">
                        <Link
                            to="/login"
                            onClick={() => setIsMenuOpen(false)}
                            className="py-3 px-4 bg-[#D9176C] text-center rounded-lg hover:bg-transparent hover:border hover:border-[#D9176C] duration-300 ease-out">
                            Log In
                        </Link>

                        <Link
                            to="/signup"
                            onClick={() => setIsMenuOpen(false)}
                            className="py-3 px-4 bg-white text-[#D9176C] text-center rounded-lg">
                            Sign Up
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
}
