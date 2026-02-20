import { MapPin, Phone, Mail, Clock, Facebook, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";

/**
 * Contact Page - Restaurant information and location
 * Design: Clean layout with contact details and embedded map
 */
export default function Contact() {
  const restaurantInfo = {
    name: "Tatun's Kambingan",
    address: "Tarlac City, Philippines",
    phone: "+63 (123) 456-789",
    email: "info@tatunsk.com",
    hours: [
      { day: "Monday - Friday", time: "10:00 AM - 10:00 PM" },
      { day: "Saturday", time: "10:00 AM - 11:00 PM" },
      { day: "Sunday", time: "10:00 AM - 10:00 PM" },
    ],
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-12">
        <div className="container text-center">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg opacity-90">
            Get in touch with Tatun's Kambingan
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12">
        <div className="container max-w-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Location */}
            <div className="bg-card rounded-xl p-6 shadow-md">
              <div className="flex items-start gap-4">
                <MapPin className="text-primary mt-1" size={28} />
                <div>
                  <h3 className="text-lg font-bold mb-2">Location</h3>
                  <p className="text-muted-foreground">{restaurantInfo.address}</p>
                  <button
                    onClick={() =>
                      window.open(
                        "https://maps.google.com/?q=Tatun's+Kambingan+Tarlac",
                        "_blank"
                      )
                    }
                    className="mt-3 text-primary font-semibold hover:underline"
                  >
                    View on Map →
                  </button>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-card rounded-xl p-6 shadow-md">
              <div className="flex items-start gap-4">
                <Phone className="text-primary mt-1" size={28} />
                <div>
                  <h3 className="text-lg font-bold mb-2">Phone</h3>
                  <p className="text-muted-foreground">{restaurantInfo.phone}</p>
                  <a
                    href={`tel:${restaurantInfo.phone}`}
                    className="mt-3 text-primary font-semibold hover:underline inline-block"
                  >
                    Call Now →
                  </a>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-card rounded-xl p-6 shadow-md">
              <div className="flex items-start gap-4">
                <Mail className="text-primary mt-1" size={28} />
                <div>
                  <h3 className="text-lg font-bold mb-2">Email</h3>
                  <p className="text-muted-foreground">{restaurantInfo.email}</p>
                  <a
                    href={`mailto:${restaurantInfo.email}`}
                    className="mt-3 text-primary font-semibold hover:underline inline-block"
                  >
                    Send Email →
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-card rounded-xl p-6 shadow-md">
              <div className="flex items-start gap-4">
                <Clock className="text-primary mt-1" size={28} />
                <div>
                  <h3 className="text-lg font-bold mb-3">Hours</h3>
                  <div className="space-y-2">
                    {restaurantInfo.hours.map((hour) => (
                      <div key={hour.day} className="text-sm">
                        <p className="font-semibold text-foreground">
                          {hour.day}
                        </p>
                        <p className="text-muted-foreground">{hour.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="bg-muted/30 rounded-xl p-8 mb-12">
            <h2 className="text-2xl font-bold mb-6">Follow Us</h2>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://facebook.com/tatunsk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                <Facebook size={20} />
                Facebook
              </a>
              <a
                href="https://wa.me/639123456789"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Map Embed */}
          <div className="bg-card rounded-xl overflow-hidden shadow-md">
            <div className="w-full h-96 bg-muted flex items-center justify-center">
              <div className="text-center">
                <MapPin className="mx-auto mb-4 text-primary" size={48} />
                <p className="text-muted-foreground mb-4">
                  Tatun's Kambingan, Tarlac City, Philippines
                </p>
                <button
                  onClick={() =>
                    window.open(
                      "https://maps.google.com/?q=Tatun's+Kambingan+Tarlac",
                      "_blank"
                    )
                  }
                  className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  Open in Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-12 bg-muted/30">
        <div className="container max-w-2xl">
          <h2 className="section-header mb-6">About Tatun's Kambingan</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Tatun's Kambingan is a Filipino restaurant located in Tarlac City,
            Philippines, that specializes in authentic goat meat dishes. The
            restaurant is popular for specialties such as Kaldereta (stew) and
            Kampukan, and it also serves other Filipino dishes like Beef
            Kare-Kare and beef steak. It is known for being a "must-visit" for
            food lovers seeking traditional Filipino cuisine.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our mission is to bring authentic Filipino flavors to every table,
            using traditional recipes and the finest ingredients. We pride
            ourselves on delivering exceptional dining experiences that celebrate
            our culinary heritage.
          </p>
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
