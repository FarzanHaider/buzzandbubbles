import { motion } from "framer-motion";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

interface DrinkCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  bgColor: string;
  index: number;
}

const DrinkCard = ({ name, description, price, image, bgColor, index }: DrinkCardProps) => {
  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addItem({
      id: `${name}-${price}`,
      name,
      price,
      image,
    });
    
    toast({
      title: "Added to cart",
      description: `${name} has been added to your order.`,
    });
  };

  // Calculate delay based on position in grid (max 4 items per row, so reset per row)
  const gridDelay = (index % 4) * 0.03;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: gridDelay }}
      viewport={{ once: true, margin: "-50px" }}
      className="group card-hover"
    >
      <div className={`${bgColor} rounded-3xl overflow-hidden border-2 border-foreground/10`}>
        <div className="relative aspect-square overflow-hidden">
          <motion.img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        
        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-display text-2xl font-bold text-foreground">{name}</h3>
            <span className="font-body text-lg font-semibold text-secondary">{price}</span>
          </div>
          <p className="font-body text-muted-foreground text-sm leading-relaxed">{description}</p>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            className="mt-4 w-full bg-foreground text-background py-3 rounded-xl font-body font-medium"
          >
            Add to Order
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default DrinkCard;
