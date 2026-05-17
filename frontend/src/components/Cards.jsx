import { cartItemsNo, cartItemsList } from "../state/cart.atom.js";
import { useAtom } from "jotai";

function Cards({ productData }) {
    const [cartItems, setCartItems] = useAtom(cartItemsList);
    const [noItems, setNoItems] = useAtom(cartItemsNo);
  // Early return if no product data
  if (!productData) {
    return (
      <div className="card-error">
        <h1>Product data not available</h1>
      </div>
    );
  }

  const {
    _id: itemId,
    image,
    name,
    category,
    description,
    price
  } = productData;

  const updateCart = () => {
    // Check if item already exists in cart (optional enhancement)
    setCartItems(prevItems => [...prevItems, itemId]);
    setNoItems(prevNo => prevNo + 1);
    console.log(cartItems);
    console.log(noItems);
  };

  return (
    <div className="bg-slate-900/70 backdrop-blur-md border border-zinc-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 m-4 max-w-md">
  
  {/* Image */}
  <div className="w-full h-64 overflow-hidden">
    <img
      src={`${import.meta.env.VITE_API_BASE}${image}`}
      alt={name}
      loading="lazy"
      className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
    />
  </div>

  {/* Content */}
  <div className="p-5 flex flex-col gap-4">
    
    {/* Title + Category */}
    <div>
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-2xl font-bold text-amber-500">
          {name}
        </h1>

        <span className="px-3 py-1 text-xs rounded-full bg-slate-800 text-zinc-300 border border-zinc-600">
          {category}
        </span>
      </div>
    </div>

    {/* Description */}
    <div>
      <h2 className="text-zinc-200 font-semibold mb-1">
        Description
      </h2>

      <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3">
        {description}
      </p>
    </div>

    {/* Footer */}
    <div className="flex items-center justify-between pt-2">
      
      {/* Price */}
      <div className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-700 to-cyan-500 text-white font-semibold shadow-md">
        Rs {price.toFixed(2)}
      </div>

      {/* Button */}
      <button
        onClick={updateCart}
        className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-900 to-red-700 text-white font-medium shadow-md hover:from-red-700 hover:to-red-500 hover:scale-105 active:scale-95 transition-all duration-200"
      >
        Add To Cart
      </button>
    </div>
  </div>
</div>
);
}

export default Cards;
