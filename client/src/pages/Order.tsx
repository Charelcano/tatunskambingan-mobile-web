import { useState } from "react";
import { MessageCircle, Mail, Phone } from "lucide-react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

/**
 * Order Page - Multiple ordering options
 * Design: Clear CTA buttons for WhatsApp, Messenger, and direct form
 */
export default function Order() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    items: "",
    notes: "",
  });

  const whatsappNumber = "639123456789"; // Placeholder - replace with actual number
  const messengerLink = "https://m.me/tatunsk"; // Placeholder - replace with actual page

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hi! I'd like to place an order from Tatun's Kambingan."
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  const handleMessenger = () => {
    window.open(messengerLink, "_blank");
  };

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend
    alert(
      `Order received! We'll contact you at ${formData.phone} to confirm.`
    );
    setFormData({ name: "", phone: "", email: "", items: "", notes: "" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      <Header />

      {/* Quick Order Options */}
      <section className="py-12 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container">
          <h2 className="section-header text-center mb-8">Order Now</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* WhatsApp */}
            <button
              onClick={handleWhatsApp}
              className="bg-green-500 text-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 flex flex-col items-center gap-4"
            >
              <MessageCircle size={48} />
              <div>
                <h3 className="text-xl font-bold">WhatsApp</h3>
                <p className="text-sm opacity-90">Quick & Easy</p>
              </div>
            </button>

            {/* Messenger */}
            <button
              onClick={handleMessenger}
              className="bg-blue-500 text-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 flex flex-col items-center gap-4"
            >
              <MessageCircle size={48} />
              <div>
                <h3 className="text-xl font-bold">Messenger</h3>
                <p className="text-sm opacity-90">Facebook Messenger</p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Order Form */}
      <section className="py-12">
        <div className="container max-w-2xl">
          <h2 className="section-header mb-8">Or Fill Out Order Form</h2>
          <form
            onSubmit={handleFormSubmit}
            className="bg-card rounded-xl shadow-md p-8 space-y-6"
          >
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Your Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                placeholder="Enter your name"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleFormChange}
                required
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                placeholder="09123456789"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleFormChange}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                placeholder="your@email.com"
              />
            </div>

            {/* Items */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Items You Want to Order *
              </label>
              <textarea
                name="items"
                value={formData.items}
                onChange={handleFormChange}
                required
                rows={4}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background resize-none"
                placeholder="e.g., 2x Sinigang na Baka, 1x Crispy Pork Sisig..."
              />
            </div>

            {/* Special Notes */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                Special Requests
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleFormChange}
                rows={3}
                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background resize-none"
                placeholder="Any special requests or allergies..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-4 rounded-lg font-bold hover:opacity-90 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Submit Order
            </button>
          </form>

          {/* Contact Info */}
          <div className="mt-12 bg-muted/30 rounded-xl p-8">
            <h3 className="text-xl font-bold mb-6">Other Ways to Reach Us</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Phone className="text-primary" size={24} />
                <div>
                  <p className="font-semibold">Call Us</p>
                  <p className="text-muted-foreground">+63 (123) 456-789</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-primary" size={24} />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-muted-foreground">
                    orders@tatunsk.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
