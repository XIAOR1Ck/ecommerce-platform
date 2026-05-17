import { useState } from "react";
import { motion } from "motion/react";
import { ToastContainer, toast } from "react-toastify";
import { isLoggedIn, userRole } from "../state/user.atom";
import { useAtom } from "jotai";
import { useNavigate } from "react-router";

function BuyerRegister() {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        phone: "",
        deliveryLocation: "",
    });
    const [loading, setLoading] = useState(false);
    const [ , setRole ] = useAtom(userRole);
    const [ , setLogin] = useAtom(isLoggedIn);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };   

    const handleForm = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            toast.error("Please fill in all fields.", { autoClose: 3000 });
            return;
        }

        setLoading(true);
        
        try {
            const endpoint = '/api/buyer/signup'
                
            const response = await fetch(`${import.meta.env.VITE_API_BASE}${endpoint}`, {
                method: "POST",
                headers: {
                       "Content-Type": "application/json",
                    },
                body: JSON.stringify(formData),
                credentials: 'include'
});
            const body = await response.json()
             console.log(body);
            if (response.status === 200) {
                toast.success("SignUp Successful! Redirecting...", { autoClose: 2000 });
                setRole("buyer");
                setLogin(true);
                setTimeout(() => navigate("/store"), 2000);
            }else {
                throw new Error(body.error)
}
        } catch (err) {
            toast.error(err.message || "SignUp Failed!!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <motion.div
                initial={ {opacity: 0}}
                animate={{opacity: 1}}
                transition={{duration: 1}}
                className="flex justify-center h-full w-full items-center bg-slate-700/50">
                
                <motion.form
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-5 w-md" onSubmit={handleForm}>
                    <div className="flex justify-center mb-3">
                        <h1 className="text-3xl font-semibold text-zinc-700">Buyer Register</h1>
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                            Username
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username" type="text" placeholder="Userame" name="username" value={formData.username} onChange={handleChange} />
                    </div>                    

                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            Email
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="text" placeholder="Email" name="email" value={formData.email} onChange={handleChange} />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="phone">
                            Phone
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="phone" type="text" placeholder="9800000000" name="phone" value={formData.phone} onChange={handleChange} />
                    </div>
                    
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                            Password
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" name="password" value={formData.password} placeholder="Password" onChange={handleChange} />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="location">
                            Delivery Location
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="location" type="text" placeholder="Pokhara" name="deliveryLocation" value={formData.deliveryLocation} onChange={handleChange} />
                    </div>
                    
                    <div className="flex items-center justify-center mt-5">
                        <button 
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
                            type="submit" 
                            disabled={loading}>
                            {loading ? "Signing Up" : "Sign Up"}
                        </button>
                    </div>
                </motion.form>
            </motion.div>   
            <ToastContainer />
        </>
    );
}

export default BuyerRegister;
