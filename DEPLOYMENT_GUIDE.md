# Tatun's Kambingan - Deployment & Setup Guide

## Overview

This is a complete mobile-first restaurant website built with **Next.js (React 19)**, **Tailwind CSS 4**, and **TypeScript**. The site is optimized for mobile devices and includes a complete menu system, ordering functionality, and restaurant information.

## Project Structure

```
tatuns-kambingan-web/
├── client/
│   ├── public/                 # Static assets (images, icons)
│   ├── src/
│   │   ├── pages/              # Page components
│   │   │   ├── Home.tsx        # Hero with quick actions
│   │   │   ├── Menu.tsx        # Menu browsing with search/filter
│   │   │   ├── Order.tsx       # Order form & WhatsApp/Messenger links
│   │   │   ├── Contact.tsx     # Contact info, hours, map
│   │   │   ├── About.tsx       # Restaurant story & QR guide
│   │   │   └── NotFound.tsx    # 404 page
│   │   ├── components/         # Reusable components
│   │   │   ├── Header.tsx      # Top header with logo
│   │   │   ├── BottomNav.tsx   # Sticky bottom navigation
│   │   │   ├── MenuItemCard.tsx # Menu item card component
│   │   │   └── ItemDetailsModal.tsx # Item details modal
│   │   ├── lib/
│   │   │   └── menuData.ts     # Menu data structure & utilities
│   │   ├── App.tsx             # Main app with routing
│   │   ├── index.css           # Global styles & Tailwind config
│   │   └── main.tsx            # React entry point
│   └── index.html              # HTML template
├── server/
│   └── index.ts                # Express server for production
├── package.json                # Dependencies & scripts
├── tsconfig.json               # TypeScript config
├── tailwind.config.js          # Tailwind CSS config
└── vite.config.ts              # Vite bundler config
```

## Features

### ✅ Implemented

- **Home Page**: Hero section with quick action buttons (Call, Map, Menu, Order)
- **Menu Page**: 
  - Search functionality across all menu items
  - Category filtering (Best Sellers, Meat, Fish, Vegetables, Dessert, Drinks, Add-ons)
  - Menu item cards with images, prices, and descriptions
  - Item details modal with quantity selector and add-ons
- **Order Page**:
  - WhatsApp integration (direct chat link)
  - Facebook Messenger integration
  - Order form with name, phone, email, items, and special requests
- **Contact Page**:
  - Restaurant location with Google Maps link
  - Phone number with call button
  - Email with mailto link
  - Operating hours
  - Social media links (Facebook, WhatsApp)
- **About Page**:
  - Restaurant story and heritage
  - Specialties showcase
  - QR code generation guide with links to tools
- **Navigation**:
  - Sticky bottom navigation bar (mobile-optimized)
  - Responsive design for all screen sizes
  - Smooth page transitions

### 🎨 Design

- **Color Scheme**: 
  - Primary: Dark Red (#8B3A3A)
  - Secondary: Gold (#EBB86F)
  - Background: Cream (#FFF8F0)
- **Typography**:
  - Headings: Playfair Display (serif)
  - Body: Poppins (sans-serif)
- **Mobile-First**: Optimized for phones, tablets, and desktops
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

## Local Development

### Prerequisites

- Node.js 18+ (v22.13.0 recommended)
- npm or pnpm (pnpm 10.4.1+ recommended)

### Installation

1. **Clone or extract the project**:
   ```bash
   cd tatuns-kambingan-web
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start development server**:
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open in browser**:
   - Local: `http://localhost:3000`
   - Network: Check terminal output for network URL

### Development Commands

```bash
# Start dev server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Type check
pnpm check

# Format code
pnpm format
```

## Customization Guide

### 1. Update Restaurant Information

**File**: `client/src/lib/menuData.ts`

```typescript
// Update menu items
export const menuItems: MenuItem[] = [
  {
    id: "item-1",
    name: "Your Dish Name",
    category: "meat",
    price: 199,
    description: "Your dish description",
    image: "https://your-image-url.com/image.jpg",
    isBestSeller: true,
    addOns: [
      { id: "addon-1", name: "Extra Rice", price: 25 },
    ],
  },
  // ... more items
];
```

### 2. Update Contact Information

**File**: `client/src/pages/Order.tsx` and `client/src/pages/Contact.tsx`

```typescript
const whatsappNumber = "639123456789"; // Replace with actual number
const messengerLink = "https://m.me/your-page"; // Replace with actual page
```

**File**: `client/src/pages/Contact.tsx`

```typescript
const restaurantInfo = {
  name: "Tatun's Kambingan",
  address: "Your Address, City, Country",
  phone: "+63 (123) 456-789",
  email: "your@email.com",
  hours: [
    { day: "Monday - Friday", time: "10:00 AM - 10:00 PM" },
    // ... more hours
  ],
};
```

### 3. Update Colors & Branding

**File**: `client/src/index.css`

```css
:root {
  /* Tatun's Kambingan brand colors */
  --primary: #8B3A3A;           /* Dark Red */
  --secondary: #EBB86F;         /* Gold */
  --background: #FFF8F0;        /* Cream */
  --foreground: #2D1F1F;        /* Dark Brown */
  /* ... more colors */
}
```

### 4. Update Logo & Header

**File**: `client/src/components/Header.tsx`

Replace the `ChefHat` icon with your logo or custom SVG:

```typescript
// Option 1: Use a different Lucide icon
import { UtensilsCrossed } from "lucide-react";

// Option 2: Use a custom image
<img src="/logo.png" alt="Logo" className="w-12 h-12" />
```

### 5. Add Menu Images

Replace placeholder image URLs in `menuData.ts` with actual dish images:

```typescript
image: "https://your-cdn.com/sinigang-na-baka.jpg"
```

**Recommended image sources**:
- Unsplash: `https://unsplash.com`
- Pexels: `https://pexels.com`
- Your own CDN or storage service

## Deployment Options

### Option 1: Vercel (Recommended)

**Advantages**: Free tier, automatic deployments, excellent Next.js support

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/tatuns-kambingan-web.git
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Custom Domain**:
   - Go to project settings
   - Add your custom domain
   - Update DNS records as instructed

### Option 2: Netlify

1. **Build the project**:
   ```bash
   pnpm build
   ```

2. **Deploy**:
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder
   - Or connect GitHub for automatic deployments

### Option 3: Self-Hosted (Node.js)

1. **Build for production**:
   ```bash
   pnpm build
   ```

2. **Start production server**:
   ```bash
   NODE_ENV=production pnpm start
   ```

3. **Deploy to your server**:
   - Use PM2, Docker, or your preferred hosting solution
   - Ensure Node.js 18+ is installed
   - Set `PORT` environment variable if needed

### Option 4: Docker

1. **Create `Dockerfile`**:
   ```dockerfile
   FROM node:22-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci
   COPY . .
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Build and run**:
   ```bash
   docker build -t tatuns-kambingan .
   docker run -p 3000:3000 tatuns-kambingan
   ```

## QR Code Generation

### How to Create QR Codes for Your Website

The **About** page includes a complete guide, but here's a quick reference:

1. **Visit a QR generator**:
   - [QR Code Generator](https://www.qr-code-generator.com)
   - [QR.io](https://qr.io)
   - [Canva QR Maker](https://www.canva.com/create/qr-codes/)

2. **Enter your URL**:
   ```
   https://yourdomain.com
   ```

3. **Customize**:
   - Add your logo in the center
   - Match your brand colors
   - Adjust error correction level

4. **Download**:
   - Save as PNG or SVG
   - Use on menus, posters, social media

## Environment Variables

Create a `.env.local` file for local development (optional):

```env
# Example - not required for this static site
VITE_API_URL=https://api.example.com
```

For production, set environment variables in your hosting platform's dashboard.

## Performance Optimization

### Image Optimization

- Use responsive images with `srcset`
- Compress images before uploading
- Use modern formats (WebP, AVIF)
- Lazy load images below the fold

### Code Splitting

- Pages are automatically code-split by Vite
- Components are lazy-loaded on demand

### Caching

- Static assets in `public/` are cached aggressively
- Add content hash to filenames when updating assets

## SEO Optimization

Update `client/index.html` for better SEO:

```html
<meta name="description" content="Tatun's Kambingan - Authentic Filipino Cuisine in Tarlac City">
<meta name="keywords" content="Filipino restaurant, Tarlac, goat meat, Kaldereta, Kampukan">
<meta property="og:title" content="Tatun's Kambingan - Authentic Filipino Cuisine">
<meta property="og:description" content="Experience authentic Filipino goat meat dishes...">
<meta property="og:image" content="https://yourdomain.com/og-image.jpg">
```

## Troubleshooting

### Dev server won't start

```bash
# Clear node_modules and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm dev
```

### Build fails

```bash
# Check for TypeScript errors
pnpm check

# Clear build cache
rm -rf dist .vite
pnpm build
```

### Images not loading

- Verify image URLs are correct and accessible
- Check CORS headers if using external CDN
- Use absolute URLs instead of relative paths

### Styling issues

- Clear browser cache (Ctrl+Shift+Delete)
- Rebuild Tailwind CSS: `pnpm build`
- Check that `index.css` is imported in `main.tsx`

## Maintenance

### Regular Updates

```bash
# Check for outdated packages
pnpm outdated

# Update packages
pnpm update

# Update to latest versions
pnpm upgrade
```

### Backup

- Regularly commit to version control
- Back up database if using backend features
- Keep deployment history

## Support & Resources

- **Vite Documentation**: https://vitejs.dev
- **React Documentation**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com
- **TypeScript**: https://www.typescriptlang.org
- **Wouter Router**: https://github.com/molefrog/wouter

## License

This project is provided as-is for Tatun's Kambingan restaurant.

## Next Steps

1. **Customize content** with your restaurant information
2. **Add real images** of your dishes
3. **Update contact details** (phone, email, address)
4. **Test on mobile devices** to ensure responsive design
5. **Deploy** to your chosen hosting platform
6. **Share QR codes** on menus, social media, and marketing materials

---

**Last Updated**: February 2026
**Version**: 1.0.0
