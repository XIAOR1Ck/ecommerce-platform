import { useAtom } from "jotai";
import { cartItemsNo, cartItemsList } from "../state/cart.atom";
import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";

function Cart() {
    const [cart, setCart] = useAtom(cartItemsList);
    const [cartNo, setCartNo] = useAtom(cartItemsNo);

    const [cartProducts, setProducts] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);

    // Fetch all cart products together
    useEffect(() => {
        const loadProducts = async () => {
            try {
                const products = await Promise.all(
                    cart.map(async (id) => {
                        const endpoint = `/api/getproducts/${id}`;

                        const response = await fetch(
                            `${import.meta.env.VITE_API_BASE}${endpoint}`
                        );

                        if (!response.ok) {
                            throw new Error("Failed to fetch product");
                        }

                        const body = await response.json();

                        return body.product;
                    })
                );

                // remove duplicates just in case
                const uniqueProducts = products.filter(
                    (product, index, self) =>
                        index ===
                        self.findIndex((p) => p._id === product._id)
                );

                setProducts(uniqueProducts);

            } catch (err) {
                console.error(err.message);
                toast.error(err.message, { autoClose: 2000 });
            }
        };

        if (cart.length > 0) {
            loadProducts();
        } else {
            setProducts([]);
        }
    }, [cart]);

    // Calculate total price
    useEffect(() => {
        const price = cartProducts.reduce(
            (acc, item) => acc + item.price,
            0
        );

        setTotalPrice(price);
    }, [cartProducts]);

    // Remove item
    const handleRemove = (itemId) => {
        // remove product object
        setProducts((prev) =>
            prev.filter((item) => item._id !== itemId)
        );

        // remove id from cart array
        setCart((prev) =>
            prev.filter((id) => id !== itemId)
        );

        // update cart count
        setCartNo((prev) => Math.max(prev - 1, 0));
    };

    if (cartProducts.length === 0) {
        return <div className="font-bold text-4xl text-zinc-400 flex justify-center m-10">No items In cart</div>;
    }

    return (
        <>
            <div className="flex justify-center flex-col items-center text-zinc-400">
                <div className="font-bold text-4xl m-5 text-amber-600">
                    Cart Item List
                </div>

                {cartProducts.map((items) => (
                    <div
                        key={items._id}
                        className="w-[90%] h-md flex bg-slate-700/60 m-3 justify-between px-5 py-2 rounded-lg"
                    >
                        <div className="flex gap-5 items-center">
                            <div className="rounded-md">
                                <img
                                    src={`${import.meta.env.VITE_API_BASE}${items.image}`}
                                    alt={items.name}
                                    className="h-20"
                                />
                            </div>

                            <div>{items.name}</div>
                        </div>

                        <div className="flex items-center gap-5">
                            <div>
                                Rs. {items.price.toFixed(2)}
                            </div>

                            <div>
                                <button
                                    className="rounded-full px-4 py-2 bg-red-500 text-white cursor-pointer hover:bg-red-300 hover:scale-105 hover:text-black"
                                    onClick={() =>
                                        handleRemove(items._id)
                                    }
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                <div className="flex justify-between rounded-lg m-3 bg-slate-950/60 min-h-15 items-center text-center p-5 w-[90%]">
                    <span>Total Price:</span>

                    <span>
                        Rs: {totalPrice.toFixed(2)}
                    </span>
                </div>
            </div>


            <ToastContainer />
        </>
    );
}

export default Cart;
