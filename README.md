# Tatun's Kambingan - Mobile Restaurant Website

A modern, mobile-first restaurant website for **Tatun's Kambingan**, an authentic Filipino restaurant in Tarlac City specializing in goat meat dishes.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (v22.13.0 recommended)
- pnpm 10.4.1+ (or npm/yarn)

### Installation & Running

```bash
# 1. Install dependencies
pnpm install

# 2. Start development server
pnpm dev

# 3. Open browser
# Local: http://localhost:3000
# Network: Check terminal output
```

## 📱 Features

### Pages
- **Home** - Hero section with quick action buttons (Call, Map, Menu, Order)
- **Menu** - Browse dishes with search and category filtering
- **Order** - Multiple ordering options (WhatsApp, Messenger, order form)
- **Contact** - Location, hours, phone, email, social links
- **About** - Restaurant story and QR code generation guide

### Key Features
✅ Mobile-optimized design with sticky bottom navigation  
✅ Search & filter menu items by category  
✅ Item details modal with quantity selector and add-ons  
✅ WhatsApp & Messenger integration for quick ordering  
✅ Responsive images and fast load times  
✅ Accessible buttons and keyboard navigation  
✅ Dark/Light theme support  

## 🎨 Design System

### Colors
- **Primary**: Dark Red (#8B3A3A) - Main brand color
- **Secondary**: Gold (#EBB86F) - Accent color
- **Background**: Cream (#FFF8F0) - Warm, inviting tone
- **Foreground**: Dark Brown (#2D1F1F) - Text color

### Typography
- **Headings**: Playfair Display (serif) - Elegant, sophisticated
- **Body**: Poppins (sans-serif) - Clean, readable

## 📁 Project Structure

```
client/
├── public/              # Static assets
├── src/
│   ├── pages/          # Page components
│   │   ├── Home.tsx
│   │   ├── Menu.tsx
│   │   ├── Order.tsx
│   │   ├── Contact.tsx
│   │   └── About.tsx
│   ├── components/     # Reusable components
│   │   ├── Header.tsx
│   │   ├── BottomNav.tsx
│   │   ├── MenuItemCard.tsx
│   │   └── ItemDetailsModal.tsx
│   ├── lib/
│   │   └── menuData.ts # Menu data structure
│   ├── App.tsx         # Main routing
│   ├── index.css       # Global styles
│   └── main.tsx        # Entry point
└── index.html
```

## 🔧 Customization

### 1. Update Menu Items

Edit `client/src/lib/menuData.ts`:

```typescript
export const menuItems: MenuItem[] = [
  {
    id: "item-1",
    name: "Sinigang na Baka",
    category: "best-sellers",
    price: 199,
    description: "Tender beef in savory tamarind stew",
    image: "https://your-image-url.jpg",
    isBestSeller: true,
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
    ],
  },
  // Add more items...
];
```

### 2. Update Contact Information

Edit `client/src/pages/Order.tsx`:
```typescript
const whatsappNumber = "639123456789"; // Your WhatsApp number
const messengerLink = "https://m.me/your-page"; // Your Messenger page
```

Edit `client/src/pages/Contact.tsx`:
```typescript
const restaurantInfo = {
  name: "Tatun's Kambingan",
  address: "Your Address, City",
  phone: "+63 (123) 456-789",
  email: "your@email.com",
  hours: [
    { day: "Monday - Friday", time: "10:00 AM - 10:00 PM" },
  ],
};
```

### 3. Update Brand Colors

Edit `client/src/index.css`:
```css
:root {
  --primary: #8B3A3A;      /* Your primary color */
  --secondary: #EBB86F;    /* Your accent color */
  --background: #FFF8F0;   /* Your background */
  --foreground: #2D1F1F;   /* Your text color */
}
```

### 4. Update Logo

Edit `client/src/components/Header.tsx`:
```typescript
// Replace ChefHat icon with your logo
import { YourIcon } from "lucide-react";
// or use an image
<img src="/your-logo.png" alt="Logo" />
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
# 1. Push to GitHub
git init && git add . && git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/repo.git
git push -u origin main

# 2. Deploy on Vercel
# Visit vercel.com → New Project → Import GitHub repo
```

### Netlify
```bash
pnpm build
# Drag & drop 'dist' folder to netlify.com
# Or connect GitHub for auto-deployments
```

### Self-Hosted
```bash
pnpm build
NODE_ENV=production pnpm start
# Runs on http://localhost:3000
```

## 📊 Menu Data Structure

```typescript
interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  addOns?: AddOn[];
  isBestSeller?: boolean;
}

interface AddOn {
  id: string;
  name: string;
  price: number;
}
```

## 🔗 QR Code Generation

The **About** page includes a complete guide. Quick steps:

1. Visit [QR Code Generator](https://www.qr-code-generator.com)
2. Enter your website URL: `https://yourdomain.com`
3. Customize with your logo and colors
4. Download as PNG/SVG
5. Use on menus, posters, and social media

## 🛠️ Available Commands

```bash
pnpm dev       # Start development server
pnpm build     # Build for production
pnpm preview   # Preview production build
pnpm check     # Type check
pnpm format    # Format code with Prettier
```

## 📱 Mobile Optimization

- Responsive design from 320px to 4K screens
- Touch-friendly buttons and navigation
- Optimized images with lazy loading
- Fast load times (< 2s on 4G)
- Accessible color contrast ratios
- Keyboard navigation support

## 🎯 SEO Tips

1. Update `client/index.html` meta tags:
```html
<meta name="description" content="Your description">
<meta property="og:title" content="Your Title">
<meta property="og:image" content="Your Image URL">
```

2. Add structured data for restaurants
3. Create sitemap.xml
4. Submit to Google Search Console

## 🐛 Troubleshooting

### Dev server won't start
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm dev
```

### Build fails
```bash
pnpm check  # Check TypeScript errors
pnpm build  # Try building again
```

### Images not loading
- Verify image URLs are accessible
- Check CORS headers
- Use absolute URLs, not relative paths

## 📚 Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Vite** - Build tool
- **Wouter** - Routing
- **Lucide React** - Icons
- **shadcn/ui** - UI components

## 📖 Documentation

- [Deployment Guide](./DEPLOYMENT_GUIDE.md) - Detailed deployment instructions
- [Vite Docs](https://vitejs.dev)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)

## 📝 License

This project is provided for Tatun's Kambingan restaurant.

## 🤝 Support

For issues or questions:
1. Check the [Deployment Guide](./DEPLOYMENT_GUIDE.md)
2. Review the code comments in components
3. Check browser console for errors

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Built with ❤️ for Tatun's Kambingan**
