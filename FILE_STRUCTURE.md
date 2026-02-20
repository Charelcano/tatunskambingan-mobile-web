# Complete File Structure & Code Reference

## Project Directory Tree

```
tatuns-kambingan-web/
├── client/
│   ├── public/                          # Static assets
│   │   └── (add favicon, images here)
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx                 # Hero with quick actions
│   │   │   ├── Menu.tsx                 # Menu browsing
│   │   │   ├── Order.tsx                # Order form & links
│   │   │   ├── Contact.tsx              # Contact info
│   │   │   ├── About.tsx                # Story & QR guide
│   │   │   └── NotFound.tsx             # 404 page
│   │   ├── components/
│   │   │   ├── ui/                      # shadcn/ui components
│   │   │   ├── Header.tsx               # Top header
│   │   │   ├── BottomNav.tsx            # Bottom navigation
│   │   │   ├── MenuItemCard.tsx         # Menu item card
│   │   │   ├── ItemDetailsModal.tsx     # Item details modal
│   │   │   ├── ErrorBoundary.tsx        # Error handling
│   │   │   └── (other shadcn components)
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx         # Theme provider
│   │   ├── hooks/                       # Custom React hooks
│   │   ├── lib/
│   │   │   └── menuData.ts              # Menu data & utilities
│   │   ├── App.tsx                      # Main app routing
│   │   ├── main.tsx                     # React entry point
│   │   └── index.css                    # Global styles
│   └── index.html                       # HTML template
├── server/
│   └── index.ts                         # Express server
├── package.json                         # Dependencies
├── tsconfig.json                        # TypeScript config
├── tailwind.config.js                   # Tailwind config
├── vite.config.ts                       # Vite config
├── README.md                            # Quick start guide
├── DEPLOYMENT_GUIDE.md                  # Detailed deployment
└── FILE_STRUCTURE.md                    # This file
```

## Key Files Overview

### Configuration Files

#### `package.json`
- Project metadata and dependencies
- Build scripts (dev, build, preview, check, format)
- Dependencies: React 19, Tailwind 4, TypeScript, etc.

#### `tsconfig.json`
- TypeScript compiler options
- Path aliases for imports (@/components, @/lib, etc.)
- Strict type checking enabled

#### `vite.config.ts`
- Vite bundler configuration
- React plugin setup
- Development server settings

#### `tailwind.config.js`
- Tailwind CSS customization
- Custom color scheme
- Plugin configuration

### Client Application

#### `client/index.html`
- HTML entry point
- Meta tags for SEO
- Google Fonts import (Poppins, Playfair Display)

#### `client/src/main.tsx`
- React application bootstrap
- Mounts React app to DOM

#### `client/src/App.tsx`
- Main application component
- Route definitions using Wouter
- Theme provider setup
- Error boundary wrapper

#### `client/src/index.css`
- Global Tailwind CSS import
- CSS custom properties (variables)
- Custom component definitions
- Brand color definitions
- Typography system

### Pages

#### `client/src/pages/Home.tsx`
**Purpose**: Landing page with hero and quick actions

**Key Components**:
- Hero section with welcome message
- Quick action buttons (Call, Map, Menu, Order)
- Featured dishes section
- About preview section

**Data Flow**: No state management, navigation-based

#### `client/src/pages/Menu.tsx`
**Purpose**: Browse and search menu items

**Key Features**:
- Search bar with real-time filtering
- Category filter tabs
- Menu item grid
- Item details modal

**State Management**:
- `selectedCategory` - Current category filter
- `searchQuery` - Search input
- `selectedItem` - Currently viewed item
- `isModalOpen` - Modal visibility
- `cart` - Shopping cart (local)

**Data Source**: `menuData.ts`

#### `client/src/pages/Order.tsx`
**Purpose**: Multiple ordering options

**Key Sections**:
- WhatsApp quick order button
- Messenger quick order button
- Order form (name, phone, email, items, notes)
- Contact info (phone, email)

**Form Handling**: React state with onChange handlers

#### `client/src/pages/Contact.tsx`
**Purpose**: Restaurant information and contact

**Key Sections**:
- Location with Google Maps link
- Phone with call button
- Email with mailto link
- Operating hours
- Social media links
- About section

**Data Structure**: `restaurantInfo` object

#### `client/src/pages/About.tsx`
**Purpose**: Restaurant story and QR code guide

**Key Sections**:
- Restaurant story
- Specialties showcase
- QR code generation guide
- Links to QR tools

### Components

#### `client/src/components/Header.tsx`
**Purpose**: Top header with logo and title

**Props**: None

**Features**:
- Logo/icon display
- Restaurant name
- Tagline

#### `client/src/components/BottomNav.tsx`
**Purpose**: Sticky bottom navigation

**Props**: None

**Features**:
- 4 navigation items (Home, Menu, Order, Contact)
- Active state highlighting
- Wouter integration for navigation

#### `client/src/components/MenuItemCard.tsx`
**Purpose**: Reusable menu item card

**Props**:
```typescript
{
  item: MenuItem,
  onAddToCart: (item) => void,
  onViewDetails: (item) => void
}
```

**Features**:
- Item image
- Best seller badge
- Name and description
- Price display
- Add to cart button

#### `client/src/components/ItemDetailsModal.tsx`
**Purpose**: Full item details with ordering options

**Props**:
```typescript
{
  item: MenuItem,
  isOpen: boolean,
  onClose: () => void,
  onAddToCart: (item, quantity, addOns) => void
}
```

**Features**:
- Large item image
- Full description
- Quantity selector
- Add-ons selection
- Total price calculation
- Add to cart button

### Data & Utilities

#### `client/src/lib/menuData.ts`
**Purpose**: Menu data structure and utilities

**Exports**:
- `MenuItem` interface
- `AddOn` interface
- `MenuCategory` interface
- `categories` array
- `addOns` array
- `menuItems` array
- `getMenuItemsByCategory()` function
- `searchMenuItems()` function

**Data Structure**:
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

### Styling

#### `client/src/index.css`
**Sections**:
1. Tailwind imports
2. CSS custom properties (variables)
3. Color theme definitions
4. Dark mode theme
5. Base layer styles
6. Component layer styles

**Custom Components**:
- `.btn-primary` - Primary button style
- `.btn-secondary` - Secondary button style
- `.card-menu` - Menu card style
- `.section-header` - Section heading style
- `.container` - Responsive container

## Component Hierarchy

```
App
├── ThemeProvider
│   └── TooltipProvider
│       ├── Router
│       │   ├── Home
│       │   │   ├── Header
│       │   │   ├── Quick Actions
│       │   │   └── BottomNav
│       │   ├── Menu
│       │   │   ├── Header
│       │   │   ├── Search Bar
│       │   │   ├── Category Filter
│       │   │   ├── MenuItemCard (x many)
│       │   │   ├── ItemDetailsModal
│       │   │   └── BottomNav
│       │   ├── Order
│       │   │   ├── Header
│       │   │   ├── Quick Order Buttons
│       │   │   ├── Order Form
│       │   │   ├── Contact Info
│       │   │   └── BottomNav
│       │   ├── Contact
│       │   │   ├── Header
│       │   │   ├── Contact Cards
│       │   │   ├── Social Links
│       │   │   ├── Map Section
│       │   │   └── BottomNav
│       │   ├── About
│       │   │   ├── Header
│       │   │   ├── Story Section
│       │   │   ├── Specialties
│       │   │   ├── QR Guide
│       │   │   └── BottomNav
│       │   └── NotFound
│       └── Toaster
```

## Data Flow

### Menu Browsing Flow
1. User navigates to `/menu`
2. Menu page loads with `selectedCategory = "best-sellers"`
3. Menu items filtered by category using `getMenuItemsByCategory()`
4. Items displayed as `MenuItemCard` components
5. User clicks card → `onViewDetails()` → Modal opens
6. User selects quantity and add-ons
7. User clicks "Add to Cart" → `onAddToCart()` → Item added to local state

### Search Flow
1. User types in search bar
2. `searchQuery` state updates
3. `searchMenuItems()` filters all items
4. Category filter is bypassed
5. Results displayed in grid

### Ordering Flow
1. User navigates to `/order`
2. User selects WhatsApp/Messenger → Opens external link
3. OR user fills order form → Submits → Alert confirmation
4. Form data could be sent to backend (not implemented)

## Styling System

### Color Variables (CSS Custom Properties)

**Light Theme** (default):
```css
--primary: #8B3A3A (Dark Red)
--secondary: #EBB86F (Gold)
--background: #FFF8F0 (Cream)
--foreground: #2D1F1F (Dark Brown)
--muted: #F5EFE7 (Light Beige)
--border: #E8DDD0 (Tan)
```

**Dark Theme**:
```css
--background: #1A0F0F (Very Dark Brown)
--foreground: #F5EFE7 (Light Beige)
--primary: #D4A574 (Lighter Brown)
--secondary: #EBB86F (Gold - same)
```

### Responsive Breakpoints

- Mobile: 320px - 640px
- Tablet: 640px - 1024px
- Desktop: 1024px+

Tailwind breakpoints used:
- `sm:` - 640px
- `md:` - 768px
- `lg:` - 1024px
- `xl:` - 1280px

## Performance Considerations

### Code Splitting
- Each page is a separate component (auto-split by Vite)
- Components are lazy-loaded on navigation

### Image Optimization
- Use responsive images with `srcset`
- Compress images before uploading
- Lazy load images below the fold

### Bundle Size
- React 19: ~42KB (gzipped)
- Tailwind CSS: ~15KB (gzipped)
- Total: ~60-80KB (gzipped)

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Android

## Accessibility Features

- Semantic HTML elements
- ARIA labels on buttons
- Keyboard navigation support
- Color contrast ratios meet WCAG AA
- Focus indicators visible
- Touch targets ≥ 44px

## Future Enhancement Ideas

1. **Backend Integration**:
   - Store orders in database
   - User accounts and order history
   - Admin dashboard for menu management

2. **Payment Processing**:
   - Stripe integration
   - Multiple payment methods

3. **Real-time Features**:
   - Order status tracking
   - Push notifications
   - Live chat support

4. **Analytics**:
   - Track popular dishes
   - User behavior analytics
   - Sales reports

5. **Mobile App**:
   - React Native version
   - Push notifications
   - Offline support

---

**Version**: 1.0.0  
**Last Updated**: February 2026
