import React from "react";
import { useCart } from "@/lib/cart";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger, DrawerFooter } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Plus, Minus, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function CartDrawer() {
  const { items, updateQuantity, removeFromCart, totalItems, totalPrice } = useCart();

  const handleWhatsAppOrder = () => {
    const text = `Hello Dhaba BR30! I would like to place an order:%0A%0A${items
      .map((item) => `${item.quantity}x ${item.name} (₹${item.price})`)
      .join("%0A")}%0A%0ATotal: ₹${totalPrice}`;
    window.open(`https://wa.me/919876543210?text=${text}`, "_blank");
  };

  if (totalItems === 0) return null;

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button
          size="lg"
          className="fixed bottom-6 right-6 h-16 rounded-full px-6 shadow-2xl hover-elevate transition-transform hover:scale-105 z-50 bg-primary text-primary-foreground"
          data-testid="button-open-cart"
        >
          <ShoppingCart className="mr-2 h-6 w-6" />
          <span className="font-bold text-lg">Cart</span>
          <Badge variant="secondary" className="ml-3 bg-white text-primary hover:bg-white/90 rounded-full w-8 h-8 flex items-center justify-center p-0">
            {totalItems}
          </Badge>
        </Button>
      </DrawerTrigger>
      <DrawerContent className="max-h-[85vh] sm:max-w-md mx-auto">
        <DrawerHeader>
          <DrawerTitle className="font-serif text-2xl">Your Order</DrawerTitle>
        </DrawerHeader>
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between border-b pb-4">
              <div className="flex-1">
                <h4 className="font-bold">{item.name}</h4>
                <p className="text-sm text-muted-foreground">₹{item.price}</p>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="font-bold w-4 text-center">{item.quantity}</span>
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                  <Plus className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-destructive ml-2" onClick={() => removeFromCart(item.id)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        <DrawerFooter className="border-t pt-4">
          <div className="flex justify-between items-center mb-4">
            <span className="font-bold text-lg">Total Amount</span>
            <span className="font-serif text-2xl font-bold text-primary">₹{totalPrice}</span>
          </div>
          <Button size="lg" className="w-full text-lg h-14 bg-[#25D366] hover:bg-[#128C7E] text-white" onClick={handleWhatsAppOrder} data-testid="button-whatsapp-order">
            Place Order via WhatsApp
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
