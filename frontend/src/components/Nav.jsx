//helped by AI
import { useState } from 'react';
import { Link } from 'react-router';
import { useAtom } from 'jotai';
import { cartItemsNo } from '../state/cart.atom';
import { userRole, isLoggedIn } from '../state/user.atom';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [role] = useAtom(userRole);
  const [noCart] = useAtom(cartItemsNo);
  const [isLogged] = useAtom(isLoggedIn);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-white/60 shadow relative z-50">
      <div className="flex w-full mx-auto px-4 justify-between h-15 items-center">
        {/* Logo */}
        <div className="flex items-center">
          <a href="#" className="text-xl font-bold text-gray-900">MyStore</a>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:block">
          <div className="ml-10 flex items-baseline space-x-4">
            <Link to="/" className="text-gray-800 hover:text-gray-600 hover:scale-103 px-3 py-2 rounded-md text-md font-medium">Home</Link>
            <Link to="/store" className="text-gray-800 hover:text-gray-600 hover:scale-103 px-3 py-2 rounded-md text-md font-medium">Store</Link>
            
            {!isLogged ? (
              // Not logged in - show register and login options
              <>
                <Link to="/buyer/signup" className="text-gray-800 hover:text-gray-600 hover:scale-103 px-3 py-2 rounded-md text-md font-medium">Register as a Buyer</Link>
                <Link to="/seller/signup" className="text-gray-800 hover:text-gray-600 hover:scale-103 px-3 py-2 rounded-md text-md font-medium">Register as a Seller</Link>
                <Link to="/login" className="text-gray-800 hover:text-gray-600 hover:scale-103 px-3 py-2 rounded-md text-md font-medium">Login</Link>
              </>
            ) : (
              // Logged in - show welcome message and cart
              <>
                <span className="text-gray-800 px-3 py-2 rounded-md text-md font-medium">
                  Welcome, {role}
                </span>
                <Link to="/cart" className="text-gray-800 hover:text-gray-600 hover:scale-103 px-3 py-2 rounded-md text-md font-medium relative">
                  Cart
                  {(role === "buyer") ? (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      cart({noCart})
                    </span>
                  ): <></>}
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={toggleMobileMenu}
            className="text-gray-800 hover:text-gray-600 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              // Close icon (X)
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Hamburger icon
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-sm shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/"
              className="block text-gray-800 hover:text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/store"
              className="block text-gray-800 hover:text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Store
            </Link>
            
            {!isLogged ? (
              // Not logged in - show register and login options
              <>
                <Link
                  to="/buyer/signup"
                  className="block text-gray-800 hover:text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Register as a Buyer
                </Link>
                <Link
                  to="/seller/signup"
                  className="block text-gray-800 hover:text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Register as a Seller
                </Link>
                <Link
                  to="/login"
                  className="block text-gray-800 hover:text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-md text-base font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </Link>
              </>
            ) : (
              // Logged in - show welcome message and cart
              <>
                <span className="block text-gray-800 px-3 py-2 rounded-md text-base font-medium">
                  Welcome, {role}
                </span>
                <Link
                  to="/cart"
                  className="block text-gray-800 hover:text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-md text-base font-medium relative"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Cart
                  {noCart > 0 && (
                    <span className="ml-2 bg-red-500 text-white text-xs rounded-full px-2 py-0.5 inline-flex items-center justify-center">
                      {noCart}
                    </span>
                  )}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
