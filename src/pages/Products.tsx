import { motion } from "framer-motion";
import DrinkCard from "@/components/DrinkCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import bobaLatte from "@/assets/boba-latte.png";
import matchaLatte from "@/assets/matcha-latte.png";
import icedCoffee from "@/assets/iced-coffee.png";
import espresso from "@/assets/espresso.png";

// Helper function to get image and bg color for products
const getProductImage = (category: string, index: number) => {
  const images = [bobaLatte, matchaLatte, icedCoffee, espresso];
  const bgColors = ["bg-cream", "bg-primary/20", "bg-secondary/20", "bg-mustard/30"];
  return {
    image: images[index % images.length],
    bgColor: bgColors[index % bgColors.length],
  };
};

// Product data organized by category
const productCategories = [
  {
    category: "Boba Milk Tea",
    products: [
      { name: "Chocolate Boba Milk Tea", price: "PKR 600-780" },
      { name: "Vanilla Boba Milk Tea", price: "PKR 600-780" },
      { name: "Strawberry Boba Milk Tea", price: "PKR 600-780" },
      { name: "Taro Boba Milk Tea", price: "PKR 600-780" },
      { name: "Honeydew Boba Milk Tea", price: "PKR 600-780" },
      { name: "Blueberry Boba Milk Tea", price: "PKR 600-780" },
      { name: "Peach Boba Milk Tea", price: "PKR 600-780" },
      { name: "Latte Boba Milk Tea", price: "PKR 600-780" },
    ],
  },
  {
    category: "Boba Iced Tea",
    products: [
      { name: "Strawberry Boba Tea", price: "PKR 560-750" },
      { name: "Passionfruit Boba Tea", price: "PKR 560-750" },
      { name: "Mango Boba Tea", price: "PKR 560-750" },
      { name: "Lychee Boba Tea", price: "PKR 560-750" },
      { name: "Orange Boba Tea", price: "PKR 560-750" },
      { name: "Pineapple Boba Tea", price: "PKR 560-750" },
      { name: "Green Apple Boba Tea", price: "PKR 560-750" },
      { name: "Blueberry Boba Tea", price: "PKR 560-750" },
      { name: "Peach Boba Tea", price: "PKR 560-750" },
      { name: "Honeydew Boba Tea", price: "PKR 560-750" },
      { name: "Lemon Boba Tea", price: "PKR 560-750" },
      { name: "String Popping Drink", price: "PKR 560-750" },
      { name: "Lassi Popping Drink", price: "PKR 560-750" },
      { name: "Red Bull Popping Drink", price: "PKR 560-750" },
    ],
  },
  {
    category: "Milk Shake",
    products: [
      { name: "Peach Milk Shake", price: "PKR 610-780" },
      { name: "Mango Milk Shake", price: "PKR 610-780" },
      { name: "Hazelnut Milk Shake", price: "PKR 610-780" },
      { name: "Oreo Milk Shake", price: "PKR 610-780" },
      { name: "Chocolate Milk Shake", price: "PKR 610-780" },
      { name: "Nutella Milk Shake", price: "PKR 610-780" },
      { name: "Banana Milk Shake", price: "PKR 610-780" },
      { name: "Peanut Butter Milk Shake", price: "PKR 610-780" },
      { name: "Vanilla Milk Shake", price: "PKR 610-780" },
      { name: "Strawberry Milk Shake", price: "PKR 610-780" },
      { name: "Almond Milk Shake", price: "PKR 610-780" },
      { name: "Cookie & Creamy Milk Shake", price: "PKR 610-780" },
      { name: "Dates Milk Shake", price: "PKR 610-780" },
    ],
  },
  {
    category: "Margaritas",
    products: [
      { name: "Mint Margarita", price: "PKR 450-600" },
      { name: "Lime Margarita", price: "PKR 450-600" },
      { name: "Pink Margarita", price: "PKR 450-600" },
      { name: "Passion Pop Margarita", price: "PKR 450-600" },
      { name: "Mango Tango Margarita", price: "PKR 450-600" },
      { name: "Tropical Sunset Margarita", price: "PKR 450-600" },
      { name: "Citrus Zing Margarita", price: "PKR 450-600" },
      { name: "Pineapple Paradise Margarita", price: "PKR 450-600" },
      { name: "Strawberry Fields Margarita", price: "PKR 450-600" },
      { name: "Special Margarita", price: "PKR 450-600" },
    ],
  },
  {
    category: "Signature Drinks",
    products: [
      { name: "Popping Boba Burst Drink", price: "PKR 740-850" },
      { name: "Soda Popping Drink", price: "PKR 740-850" },
      { name: "Passion Popper", price: "PKR 740-850" },
      { name: "Tropical Fizz", price: "PKR 740-850" },
      { name: "Strawberry Fields", price: "PKR 740-850" },
      { name: "Mango Tango Boba", price: "PKR 740-850" },
      { name: "Citrus Splash", price: "PKR 740-850" },
    ],
  },
  {
    category: "Iced Coffee",
    products: [
      { name: "Latte Iced Coffee", price: "PKR 850-950" },
      { name: "Café Mocha Iced Coffee", price: "PKR 850-950" },
      { name: "Orange Iced Coffee", price: "PKR 850-950" },
      { name: "Caramel Iced Coffee", price: "PKR 850-950" },
      { name: "Iced Macchiato", price: "PKR 850-950" },
      { name: "Mint Iced Latte", price: "PKR 850-950" },
      { name: "Hazelnut Iced Coffee", price: "PKR 850-950" },
      { name: "Almond Iced Latte", price: "PKR 850-950" },
      { name: "Cold Brew", price: "PKR 850-950" },
      { name: "Iced Americano", price: "PKR 850-950" },
    ],
  },
];

const Products = () => {
  let productIndex = 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-20 md:pb-0">
        <section className="py-24 bg-muted/50 relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-background to-transparent" />
          
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <span className="inline-block bg-mustard/30 text-foreground px-4 py-2 rounded-full font-body text-sm font-medium mb-4">
                Our Complete Menu
              </span>
              <h2 className="font-display text-5xl md:text-6xl font-black mb-4">
                All <span className="text-secondary">Products</span>
              </h2>
              <p className="font-body text-muted-foreground max-w-lg mx-auto">
                Discover our full range of delicious beverages crafted with premium ingredients and served with love.
              </p>
            </motion.div>

            {productCategories.map((category, categoryIndex) => {
              const categoryStartIndex = productIndex;
              return (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4 }}
                  className="mb-16"
                >
                  <motion.h3 
                    className="font-display text-3xl md:text-4xl font-bold mb-8 text-center"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3 }}
                  >
                    {category.category}
                  </motion.h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {category.products.map((product, productIdx) => {
                      const { image, bgColor } = getProductImage(category.category, productIndex);
                      const currentIndex = productIndex++;
                      return (
                        <DrinkCard
                          key={product.name}
                          name={product.name}
                          description={`Delicious ${product.name.toLowerCase()} made with premium ingredients.`}
                          price={product.price}
                          image={image}
                          bgColor={bgColor}
                          index={categoryStartIndex + productIdx}
                        />
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Products;

