import { Route, Routes } from "react-router-dom";

// Layouts Components
import PublicLayout from "../layouts/PublicLayout";

// App Pages
import Home from "../pages/app/Home";
import Books from "../pages/app/Books";
import Book from "../pages/app/Book";
import AboutUs from "../pages/app/AboutUs";
import NotFound from "../pages/NotFound";

// Authentication Pages
import LogIn from "../pages/authentication/LogIn";
import SignUp from "../pages/authentication/SignUp";
import ForgetPassword from "../pages/authentication/ForgetPassword";
import AddCode from "../pages/authentication/AddCode";
import ResetPassword from "../pages/authentication/ResetPassword";

export default function AppRoutes() {
    return (
        <>
            <Routes>
                <Route element={<PublicLayout />}>
                    {/* Auth */}
                    <Route path="/login" element={<LogIn />} />
                    <Route path="/signup" element={<SignUp />} />
                    <Route path="/forget-password" element={<ForgetPassword />} />
                    <Route path="/add-code" element={<AddCode />} />
                    <Route path="/reset-password" element={<ResetPassword />} />

                    {/* App */}
                    <Route path="/" element={<Home />} />
                    <Route path="/books" element={<Books />} />
                    <Route path="/books/show/:bookId" element={<Book />} />
                    <Route path="/about-us" element={<AboutUs />} />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
}
