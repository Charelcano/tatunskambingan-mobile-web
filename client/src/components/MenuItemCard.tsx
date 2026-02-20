import { MenuItem } from "@/lib/menuData";
import { Plus } from "lucide-react";

interface MenuItemCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
  onViewDetails: (item: MenuItem) => void;
}

export default function MenuItemCard({
  item,
  onAddToCart,
  onViewDetails,
}: MenuItemCardProps) {
  return (
    <div className="card-menu cursor-pointer" onClick={() => onViewDetails(item)}>
      {/* Image Container */}
      <div className="relative w-full h-48 bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {item.isBestSeller && (
          <div className="absolute top-2 right-2 bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-bold">
            Best Seller
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-foreground mb-1 line-clamp-2">
          {item.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {item.description}
        </p>

        {/* Price and Add Button */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">₱{item.price}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(item);
            }}
            className="bg-secondary text-secondary-foreground p-2 rounded-full hover:opacity-90 transition-all duration-200 shadow-md hover:shadow-lg"
            aria-label={`Add ${item.name} to cart`}
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
