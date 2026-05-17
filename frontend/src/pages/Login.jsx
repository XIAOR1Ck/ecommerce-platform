import { useState } from "react";
import { motion } from "motion/react";
import { ToastContainer, toast } from "react-toastify";
import { userRole, isLoggedIn } from "../state/user.atom";
import { useAtom } from "jotai";
import { useNavigate } from "react-router";


function Login() {
    const [formData, setFormData] = useState({
        role: "Buyer",
        email: "",
        password: "",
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
            const endpoint = formData.role === 'Buyer' 
                ? '/api/buyer/login' 
                : '/api/seller/login';
                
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
                toast.success("Login Successful!", { autoClose: 2000 });
                
                setRole(formData.role);
                setLogin(true);
                setTimeout(() => navigate("/store"), 2000);

            }else {
                throw new Error(body.error)
}
        } catch (err) {
            toast.error(err.message || "Login Failed!!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <motion.div
                className="flex justify-center h-full w-full items-center bg-slate-700/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}>
                
                <motion.form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-5 w-md" onSubmit={handleForm}
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
>
                    <div className="flex justify-center mb-3">
                        <h1 className="text-3xl font-semibold text-zinc-700">Login</h1>
                    </div>
                    
                    <div className="flex justify-center m-2" role="group">
                        <label className="relative">
                            <input type="radio" name="role" value="Buyer" checked={formData.role === "Buyer"} className="sr-only peer" onChange={handleChange} />
                            <span className="block px-4 py-2 text-sm font-medium rounded-l-md border border-gray-200 bg-white text-gray-700 peer-checked:bg-blue-500 peer-checked:text-white peer-checked:border-blue-500 hover:bg-gray-50 peer-checked:hover:bg-blue-600 cursor-pointer transition-colors">
                                Buyer
                            </span>
                        </label>
                        
                        <label className="relative">
                            <input type="radio" name="role" value="Seller" checked={formData.role === "Seller"} className="sr-only peer" onChange={handleChange} />
                            <span className="block px-4 py-2 text-sm font-medium border-t border-b border-gray-200 bg-white text-gray-700 peer-checked:bg-blue-500 peer-checked:text-white peer-checked:border-blue-500 hover:bg-gray-50 peer-checked:hover:bg-blue-600 cursor-pointer transition-colors">
                                Seller
                            </span>
                        </label>
                    </div>
                    
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            Email
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="email" type="text" placeholder="Email" name="email" value={formData.email} onChange={handleChange} />
                    </div>
                    
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                            Password
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" name="password" value={formData.password} placeholder="Password" onChange={handleChange} />
                    </div>
                    
                    <div className="flex items-center justify-center">
                        <button 
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
                            type="submit" 
                            disabled={loading}>
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </div>
                </motion.form>
            </motion.div>   
            <ToastContainer />
        </>
    );
}

export default Login;
