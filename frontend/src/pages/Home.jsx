import { motion } from "motion/react";
import sinkingFund from "../../public/sinking-fund.jpg"
import { Link } from "react-router";
function Home() {

    return (
    <div className="flex justify-center flex-col items-center">
            <motion.div
            initial={{opacity: 0, y: 100}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 2}}
            className="text-zinc-300 rounded-2xl flex flex-col justify-center text-center m-10 w-lg items-center p-10">
                <p className="text-3xl playwrite-regular">Welcome To</p>
                <h1 className="font-medium text-7xl mt-4 text-rose-200 playwrite-italic">My Store</h1>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-5 md:grid-rows-2 md:w-250 h-100 gap-6">
                <div className="md:col-span-3 md:row-span-2 md:row-start-1 md:col-start-1 bg-cover bg-center rounded-2xl h-100"
                style={{backgroundImage: `url(${sinkingFund})`}}></div>
                <motion.div className="md:col-span-2 md:row-span-1 md:row-start-1 md:col-start-4 rounded-xl border border-zinc-500 backdrop-blur-sm flex flex-col justify-between items-center p-5 h-50"
                whileHover={{scale: 1.05}}
                >
                    <h1 className="font-medium text-rose-300 text-4xl playwrite-italic">Want to sell?</h1>
                    <Link to="/seller/signup">
                        <motion.button className="bg-rose-500 hover:bg-rose-300 hover:text-zinc-600 rounded-2xl p-3 text-2xl text-zinc-300 border-2 border-gray-600"
                        whileHover={{scale: 1.05, y: -2}}
                        whileTap={{scale: 0.9, y: 1}}
                        tansition={{type: "spring"}}
                        >Join as seller</motion.button>
                    </Link>
                </motion.div>
                    <motion.div className="md:col-span-2 md:row-span-1 md:row-start-2 md:col-start-4 rounded-xl border border-zinc-500 backdrop-blur-sm flex flex-col justify-between items-center p-5 h-50"
                whileHover={{scale: 1.05}}
                >
                    <h1 className="font-medium text-rose-300 text-4xl playwrite-regular">Or Buy Maybe?</h1>
                    <Link to="/buyer/signup">
                        <motion.button className="bg-rose-500 hover:bg-rose-300 hover:text-zinc-600 rounded-2xl p-3 text-2xl text-zinc-300 border-2 border-gray-600"
                        whileHover={{scale: 1.05, y: -2}}
                        whileTap={{scale: 0.9, y: 1}}
                        tansition={{type: "spring"}}
                        >Join as a buyer</motion.button>
                    </Link>
                </motion.div>

            </div>

    </div>
    );
}
export default Home;
