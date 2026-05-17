import Product from "../models/product.model.js";

export const fetchAllProducts = async (req, res) => {
    try {
       const products = await Product.find();
        return res.status(200).json({products});

    } catch (err) {
       return res.status(500).json({error: "failed to fetch products"}); 
    }
}

