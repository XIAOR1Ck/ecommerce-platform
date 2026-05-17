import { Route, Routes } from "react-router";
import Login from "../pages/Login";
import SellerRegister from "../pages/SellerRegister";
import BuyerRegister from "../pages/BuyerRegister";
import Home from "../pages/Home";
import AddItems from "../pages/AddItems";

function AppRoutes () {

    return(
    <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/seller/signup" element={<SellerRegister />} />
            <Route path="/buyer/signup" element={<BuyerRegister />} />
            <Route path="/seller/additems" element={<AddItems />} />

    </Routes>
    );
}

export default AppRoutes;
