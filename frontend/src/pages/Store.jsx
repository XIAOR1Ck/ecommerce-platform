import Cards from "../components/Cards";
import { ToastContainer, toast } from "react-toastify";
import { useEffect } from "react";
import { useState } from "react";

function Store(){
    const [productList, setProductList] = useState([]);
    const fetchItems = async () => {
        try {
        const endpoint = "/api/getproducts";
        const response = await fetch(`${import.meta.env.VITE_API_BASE}${endpoint}`);
        if(!response.ok) throw new Error("Failed to fetch products!!");    
        const body = await response.json();
        setProductList(body.products);
    
        } catch (err) {
           toast.error(err.message, {timeout: 2000}); 
        }            
}
    useEffect(() => {
    fetchItems();
},[]);
        return (
  <>
    <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">    
    {productList.map(items => (
      <Cards productData={items} />
    ))}
    </div>
    <ToastContainer />
  </>
);
}

export default Store;
