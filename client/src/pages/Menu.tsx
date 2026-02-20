import { useState } from "react";
import { Search } from "lucide-react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import MenuItemCard from "@/components/MenuItemCard";
import ItemDetailsModal from "@/components/ItemDetailsModal";
import {
  MenuItem,
  AddOn,
  categories,
  menuItems,
  getMenuItemsByCategory,
  searchMenuItems,
} from "@/lib/menuData";

/**
 * Menu Page - Browse and search menu items
 * Design: Clean grid layout with category filters and search
 * Features: Search functionality, category filtering, item details modal
 */
export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("best-sellers");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number; addOns: AddOn[] }[]>([]);

  const displayItems =
    searchQuery.length > 0
      ? searchMenuItems(searchQuery)
      : getMenuItemsByCategory(selectedCategory);

  const handleAddToCart = (item: MenuItem, quantity: number, addOns: AddOn[]) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) =>
          c.item.id === item.id
            ? { ...c, quantity: c.quantity + quantity, addOns }
            : c
        );
      }
      return [...prev, { item, quantity, addOns }];
    });

    // Show toast notification
    const message = `${item.name} added to cart!`;
    if (window.confirm(message + "\n\nContinue shopping?")) {
      // Continue shopping
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      <Header />

      {/* Search Bar */}
      <div className="bg-primary text-primary-foreground py-6 sticky top-0 z-40">
        <div className="container">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary-foreground/60" size={20} />
            <input
              type="text"
              placeholder="Search our menu..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSelectedCategory("best-sellers");
              }}
              className="w-full pl-12 pr-4 py-3 rounded-lg bg-primary-foreground text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>
        </div>
      </div>

      {/* Category Filter */}
      {searchQuery.length === 0 && (
        <div className="bg-muted/50 py-4 sticky top-16 z-40 overflow-x-auto">
          <div className="container flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-card text-foreground hover:bg-muted"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Menu Items Grid */}
      <section className="py-8">
        <div className="container">
          {displayItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                No items found. Try a different search or category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onAddToCart={() => {
                    setSelectedItem(item);
                    setIsModalOpen(true);
                  }}
                  onViewDetails={() => {
                    setSelectedItem(item);
                    setIsModalOpen(true);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Item Details Modal */}
      {selectedItem && (
        <ItemDetailsModal
          item={selectedItem}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedItem(null);
          }}
          onAddToCart={handleAddToCart}
        />
      )}

      <BottomNav />
    </div>
  );
}
