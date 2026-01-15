import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";

interface CartProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// WhatsApp number in international format (Pakistan country code: 92)
const WHATSAPP_NUMBER = "923004030556";

const Cart = ({ open, onOpenChange }: CartProps) => {
  const { items, updateQuantity, removeItem, clearCart, totalItems } = useCart();

  const formatOrderMessage = () => {
    let message = "🍵 *Order Details*\n\n";
    message += "Items:\n";
    
    items.forEach((item) => {
      message += `• ${item.name} x${item.quantity} - ${item.price}\n`;
    });

    message += `\n*Total Items: ${totalItems}*\n\n`;
    message += "Please confirm the order.";

    return encodeURIComponent(message);
  };

  const handleOrderViaWhatsApp = () => {
    if (items.length === 0) return;
    
    const message = formatOrderMessage();
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, "_blank");
    clearCart();
    onOpenChange(false);
  };

  const calculateTotal = () => {
    // Extract numeric values from price strings (e.g., "PKR 600-780" -> 780)
    return items.reduce((total, item) => {
      const priceRange = item.price.replace(/PKR\s*/g, "");
      const maxPrice = priceRange.includes("-")
        ? parseInt(priceRange.split("-")[1].trim())
        : parseInt(priceRange);
      return total + maxPrice * item.quantity;
    }, 0);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="font-display text-2xl font-bold">Your Order</SheetTitle>
          <SheetDescription>
            Review your items before placing the order
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingCart className="w-16 h-16 text-muted-foreground mb-4" />
              <p className="font-body text-muted-foreground text-lg">Your cart is empty</p>
              <p className="font-body text-muted-foreground text-sm mt-2">
                Add some delicious drinks to get started!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-start gap-4 p-4 rounded-lg border border-border bg-muted/50"
                >
                  <div className="flex-1">
                    <h3 className="font-display font-semibold text-lg mb-1">{item.name}</h3>
                    <p className="font-body text-sm text-muted-foreground mb-3">{item.price}</p>
                    
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 border border-border rounded-lg">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="font-body font-medium w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 text-destructive hover:text-destructive"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-body font-semibold text-lg">
                      {(() => {
                        const priceRange = item.price.replace(/PKR\s*/g, "");
                        const maxPrice = priceRange.includes("-")
                          ? parseInt(priceRange.split("-")[1].trim())
                          : parseInt(priceRange);
                        return `PKR ${maxPrice * item.quantity}`;
                      })()}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <SheetFooter className="flex-col gap-3 sm:flex-col">
            <div className="flex items-center justify-between w-full p-4 bg-muted rounded-lg">
              <span className="font-display font-bold text-xl">Total:</span>
              <span className="font-display font-bold text-xl text-secondary">
                PKR {calculateTotal()}
              </span>
            </div>
            
            <Button
              onClick={handleOrderViaWhatsApp}
              className="w-full bg-primary text-primary-foreground py-6 text-lg font-semibold"
              size="lg"
            >
              Order via WhatsApp
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default Cart;

