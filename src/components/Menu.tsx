import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import DrinkCard from "./DrinkCard";
import bobaLatte from "@/assets/boba-latte.png";
import matchaLatte from "@/assets/matcha-latte.png";
import icedCoffee from "@/assets/iced-coffee.png";
import espresso from "@/assets/espresso.png";

const drinks = [
  {
    name: "Boba Latte",
    description: "Our signature cold boba latte with fresh tapioca pearls and house-made brown sugar syrup.",
    price: "$6.50",
    image: bobaLatte,
    bgColor: "bg-cream",
  },
  {
    name: "Matcha Magic",
    description: "Premium ceremonial grade matcha, oat milk, and a touch of honey for the perfect zen moment.",
    price: "$7.00",
    image: matchaLatte,
    bgColor: "bg-primary/20",
  },
  {
    name: "Iced Cortado",
    description: "Bold espresso balanced with silky cold milk over ice. Simple, strong, satisfying.",
    price: "$5.50",
    image: icedCoffee,
    bgColor: "bg-secondary/20",
  },
  {
    name: "Double Shot",
    description: "Two shots of our house-roasted espresso with a perfect crema. For the coffee purist.",
    price: "$4.00",
    image: espresso,
    bgColor: "bg-mustard/30",
  },
];

const Menu = () => {
  return (
    <section id="menu" className="py-12 md:py-24 bg-muted/50 relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-background to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-16"
        >
          <span className="inline-block bg-mustard/30 text-foreground px-3 py-1.5 md:px-4 md:py-2 rounded-full font-body text-xs md:text-sm font-medium mb-3 md:mb-4">
            The Good Stuff
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-3 md:mb-4">
            Our <span className="text-secondary">Favorites</span>
          </h2>
          <p className="font-body text-muted-foreground text-sm md:text-base max-w-lg mx-auto px-4 md:px-0">
            Crafted with love, served with a smile. Each drink tells a story of quality and care.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {drinks.map((drink, index) => (
            <DrinkCard key={drink.name} {...drink} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-8 md:mt-12"
        >
          <Link to="/products">
            <motion.button
              whileHover={{ scale: 1.05, rotate: -1 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-foreground text-foreground px-6 py-3 md:px-8 md:py-4 rounded-full font-body font-semibold text-base md:text-lg inline-flex items-center gap-2"
            >
              View Full Menu
              <span className="text-lg md:text-xl">→</span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu;
