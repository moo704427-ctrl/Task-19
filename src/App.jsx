import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./Routes/AppRoutes";

export default function App() {
    return (
        <>
            <div className="font-mainFamily bg-[#F5F5F5] text-[#222222] overflow-hidden">
                <BrowserRouter>
                    <AppRoutes />
                </BrowserRouter>
            </div>
        </>
    );
}
