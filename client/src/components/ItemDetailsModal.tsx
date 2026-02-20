import { MenuItem, AddOn } from "@/lib/menuData";
import { X, Plus, Minus } from "lucide-react";
import { useState } from "react";

interface ItemDetailsModalProps {
  item: MenuItem;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, selectedAddOns: AddOn[]) => void;
}

export default function ItemDetailsModal({
  item,
  isOpen,
  onClose,
  onAddToCart,
}: ItemDetailsModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedAddOns, setSelectedAddOns] = useState<AddOn[]>([]);

  if (!isOpen) return null;

  const toggleAddOn = (addOn: AddOn) => {
    setSelectedAddOns((prev) =>
      prev.find((a) => a.id === addOn.id)
        ? prev.filter((a) => a.id !== addOn.id)
        : [...prev, addOn]
    );
  };

  const totalPrice =
    item.price * quantity + selectedAddOns.reduce((sum, a) => sum + a.price, 0);

  const handleAddToCart = () => {
    onAddToCart(item, quantity, selectedAddOns);
    setQuantity(1);
    setSelectedAddOns([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <div className="bg-card text-card-foreground w-full rounded-t-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-5">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-muted p-2 rounded-full hover:bg-muted/80 transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Image */}
        <div className="w-full h-64 bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Title and Price */}
          <div className="mb-4">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              {item.name}
            </h2>
            <p className="text-lg text-primary font-bold">₱{item.price}</p>
          </div>

          {/* Description */}
          <p className="text-muted-foreground mb-6 leading-relaxed">
            {item.description}
          </p>

          {/* Quantity Selector */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-3">Quantity</label>
            <div className="flex items-center gap-3 bg-muted p-2 rounded-lg w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-1 hover:bg-muted-foreground/20 rounded transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus size={18} />
              </button>
              <span className="text-lg font-bold w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-1 hover:bg-muted-foreground/20 rounded transition-colors"
                aria-label="Increase quantity"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* Add-ons */}
          {item.addOns && item.addOns.length > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-3">Add-ons</label>
              <div className="space-y-2">
                {item.addOns.map((addOn) => (
                  <label
                    key={addOn.id}
                    className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={selectedAddOns.some((a) => a.id === addOn.id)}
                      onChange={() => toggleAddOn(addOn)}
                      className="w-5 h-5 rounded cursor-pointer"
                    />
                    <span className="flex-1 font-medium">{addOn.name}</span>
                    <span className="text-primary font-bold">₱{addOn.price}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Total and Add to Cart */}
          <div className="border-t border-border pt-4 mb-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold">Total:</span>
              <span className="text-2xl font-bold text-primary">₱{totalPrice}</span>
            </div>
            <button
              onClick={handleAddToCart}
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:opacity-90 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Add to Cart
            </button>
          </div>

          {/* Close Button Alternative */}
          <button
            onClick={onClose}
            className="w-full bg-muted text-muted-foreground py-2 rounded-lg font-semibold hover:opacity-80 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
