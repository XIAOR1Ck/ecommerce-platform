import { motion } from "motion/react";
import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
function AddItems () {
    const [itemData, setItemsData] = useState({
        name: "",
        description: "",
        price: "",
        category: "Misc",
});

    const [imageFile, setImageFile] = useState(null);

    const handleChange = (e) => {
        setItemsData({...itemData, [e.target.name]: e.target.value});
}

    const handleFileChange = (e) => {
        setImageFile(e.target.files[0]);
}
    
//handle form submit
    const handleForm = async (e) => {
        e.preventDefault();
        if (!imageFile){
            toast.error("Image Is required!!!", {autoclose: 2000});
            return;
        }
        try {
            const fd = new FormData();
            fd.append('image', imageFile);
            fd.append('name', itemData.name);
            fd.append('description', itemData.description);
            fd.append('price', itemData.price);
            fd.append('category', itemData.category);
            // append other data
            
           const endpoint = '/api/seller/addproduct';
            const response = await fetch(`${import.meta.env.VITE_API_BASE}${endpoint}`, {
                method: "POST", 
                body: fd,
                credentials: 'include',
});
            const body = await response.json();
            if (response.status === 200) {
                toast.success("Product Added Succesfully!!", {timeout: 2000});
} else {
    throw new Error({message: body.error});
}
        

        } catch (err) {
            toast.error(err.error || "Failed To Add Product!!");
        }
}
    return (
        <>
            <motion.div
                className="flex justify-center h-full w-full items-center bg-slate-700/50 "
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}>
                
                <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-5 w-md" onSubmit={handleForm} encType="multipart/form-data" >
                    <div className="flex justify-center mb-3">
                        <h1 className="text-3xl font-semibold text-zinc-700">Add New Product</h1>
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="productname">
                            Product Name
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="productname" type="text" placeholder="Name" name="name" value={itemData.name} onChange={handleChange} />
                    </div>                    

                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
                            Description
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="description" type="text" placeholder="description" name="description" value={itemData.description} onChange={handleChange} />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="price">
                            Price
                        </label>
                        <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="price" type="number" name="price" value={itemData.price} onChange={handleChange} />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="image">
                            Image
                        </label>
                        <input className="w-full
    text-sm
    text-gray-700

    file:mr-4
    file:py-2
    file:px-4
    file:rounded-lg
    file:border-0

    file:text-sm
    file:font-semibold

    file:bg-blue-50
    file:text-blue-700

    hover:file:bg-blue-100
    cursor-pointer" id="image" type="file" placeholder="description" name="file" onChange={handleFileChange} />
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="category">
                            Category
                        </label>
                       <select name="category" id="category" value={itemData.category} onChange={handleChange} className="w-full
        appearance-none
        border-2
        border-gray-300
        rounded
        bg-white
        px-4
        py-2
        pr-10
        text-gray-700
        shadow-sm
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
        focus:border-blue-500">
                           <option value="Misc">Misc</option>
                           <option value="Kitchen">Kitchen</option>
                           <option value="Education">Education</option>
                           <option value="Travel">Travel</option>
                           <option value="Fashion">Fashion</option> 
                        </select> 
                    </div>

                    
                                        
                    <div className="flex items-center justify-center">
                        <button 
                            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
                            type="submit" > Add Product
                        </button>
                    </div>
                </form>
            </motion.div>               <ToastContainer />
        </>
    );
}

export default AddItems
