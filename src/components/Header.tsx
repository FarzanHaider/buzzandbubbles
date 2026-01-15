import { useState } from "react";
import { motion } from "framer-motion";
import { Coffee, ShoppingCart } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import Cart from "./Cart";

const Header = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const { totalItems } = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
      >
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to="/" className="flex items-center gap-2 text-foreground">
              <Coffee className="w-8 h-8 text-primary" />
              <span className="font-display text-2xl font-bold">Cold Boba</span>
            </Link>
          </motion.div>

          <ul className="hidden md:flex items-center gap-8">
            {["Home", "Products", "Contact Us"].map((item, index) => {
              const getLinkTo = () => {
                if (item === "Home") return "/";
                if (item === "Products") return "/products";
                if (item === "Contact Us") return "/locations";
                return "/";
              };
              return (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                >
                  <Link
                    to={getLinkTo()}
                    className="font-body text-muted-foreground hover:text-foreground transition-colors relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary group-hover:w-full transition-all duration-300" />
                  </Link>
                </motion.li>
              );
            })}
          </ul>

          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCartOpen(true)}
              className="relative p-3 rounded-full bg-background border border-border hover:bg-muted transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="w-5 h-5 text-foreground" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                >
                  {totalItems > 9 ? "9+" : totalItems}
                </motion.span>
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCartOpen(true)}
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-body font-medium shadow-lg shadow-primary/25"
            >
              Order Now
            </motion.button>
          </div>
        </nav>
      </motion.header>
      <Cart open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
};

export default Header;
