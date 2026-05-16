import { Route, Routes } from "react-router";
import Login from "../pages/Login";
import SellerRegister from "../pages/SellerRegister";
import BuyerRegister from "../pages/BuyerRegister";

function AppRoutes () {

    return(
    <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/seller/signup" element={<SellerRegister />} />
            <Route path="/buyer/signup" element={<BuyerRegister />} />

    </Routes>
    );
}

export default AppRoutes;
