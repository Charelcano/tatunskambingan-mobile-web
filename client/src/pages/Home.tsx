import { useLocation } from "wouter";
import { Phone, MapPin, Menu, ShoppingBag } from "lucide-react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

/**
 * Home Page - Hero section with quick actions
 * Design: Warm, welcoming Filipino restaurant aesthetic
 * Colors: Dark red (#8B3A3A) primary, cream (#FFF8F0) background, gold (#EBB86F) accent
 * Typography: Playfair Display for headings, Poppins for body
 */
export default function Home() {
  const [, navigate] = useLocation();

  const quickActions = [
    {
      icon: Phone,
      label: "Call",
      action: () => window.location.href = "tel:+63123456789",
      color: "bg-blue-500",
    },
    {
      icon: MapPin,
      label: "Map",
      action: () => window.open("https://maps.google.com/?q=Tatun's+Kambingan+Tarlac", "_blank"),
      color: "bg-red-500",
    },
    {
      icon: Menu,
      label: "Menu",
      action: () => navigate("/menu"),
      color: "bg-yellow-500",
    },
    {
      icon: ShoppingBag,
      label: "Order",
      action: () => navigate("/order"),
      color: "bg-green-500",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/20 to-secondary/20 py-12 overflow-hidden">
        <div className="container">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-primary">
              Welcome!
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Tatun's Kambingan is a Filipino restaurant located in Tarlac City,
              Philippines, that specializes in authentic goat meat dishes.
              Discover traditional Filipino cuisine at its finest.
            </p>
          </div>

          {/* Decorative element */}
          <div className="mt-8 flex justify-center">
            <div className="w-24 h-24 bg-secondary/30 rounded-full blur-2xl"></div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12">
        <div className="container">
          <h2 className="section-header text-center mb-8">What Are You Here For?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map(({ icon: Icon, label, action, color }) => (
              <button
                key={label}
                onClick={action}
                className="group flex flex-col items-center justify-center gap-3 p-6 bg-card rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
              >
                <div className={`${color} p-4 rounded-full text-white group-hover:scale-110 transition-transform duration-200`}>
                  <Icon size={28} />
                </div>
                <span className="font-bold text-foreground">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <h2 className="section-header">Our Specialties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-primary mb-2">Kaldereta</h3>
              <p className="text-muted-foreground mb-4">
                Goat meat stew with potatoes, carrots, and tomato sauce. Rich and savory.
              </p>
              <button
                onClick={() => navigate("/menu")}
                className="btn-secondary text-sm"
              >
                View Menu
              </button>
            </div>
            <div className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-primary mb-2">Kampukan</h3>
              <p className="text-muted-foreground mb-4">
                Goat meat stew with liver and other offal, cooked in a rich broth.
              </p>
              <button
                onClick={() => navigate("/menu")}
                className="btn-secondary text-sm"
              >
                View Menu
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12">
        <div className="container text-center">
          <h2 className="section-header mb-6">About Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-6">
            Tatun's Kambingan is known for being a "must-visit" for food lovers seeking
            traditional Filipino cuisine. Our specialties include authentic goat meat dishes
            like Kaldereta and Kampukan, as well as other Filipino favorites such as Beef
            Kare-Kare and beef steak.
          </p>
          <button
            onClick={() => navigate("/contact")}
            className="btn-primary"
          >
            Learn More & Contact
          </button>
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
