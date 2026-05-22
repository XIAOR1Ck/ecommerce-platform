import Product from "../models/product.model.js";

export const fetchAllProducts = async (req, res) => {
    try {
       const products = await Product.find();
        return res.status(200).json({products});

    } catch (err) {
       return res.status(500).json({error: "failed to fetch products"}); 
    }
}

export const productdetails = async (req, res) => {
    const { id } = req.params;
    try {
      const product = await Product.findById(id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.status(200).json({ product });
    } catch (error) {
      console.error("Error fetching product details:", error);
      res.status(500).json({ message: "Failed to fetch product details" });
    }
  }
