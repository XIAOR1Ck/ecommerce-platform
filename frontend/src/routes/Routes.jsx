import { Route, Routes } from "react-router";
import Login from "../pages/Login";

function AppRoutes () {

    return(
    <Routes>
            <Route path="/login" element={<Login />} />

    </Routes>
    );
}

export default AppRoutes;
