# Listaria - Animated E-commerce Classified Website

A fully functional, production-ready animated e-commerce classified website built with Next.js, TailwindCSS, and Framer Motion. Listaria is like OLX - a marketplace where users can buy and sell everything from cars to electronics, books to vintage items.

## 🚀 Features

### Core Features
- **Animated UI**: Smooth animations and transitions using Framer Motion
- **Google Authentication**: Secure login via Supabase
- **Product Listings**: Browse and search thousands of items
- **Category-based Shopping**: Cars, Devices, Thrifting, Electronics, Books
- **Real-time Chat**: In-product messaging between buyers and sellers
- **Payment Integration**: Secure payments via Stripe
- **Order Tracking**: Complete delivery management system
- **User Profiles**: Comprehensive user management
- **Admin Panel**: Full administrative control

### Design Features
- **Gen Z Aesthetic**: Colorful gradients, glassmorphism, neon effects
- **Mobile-first**: Responsive design for all devices
- **Interactive UI**: Hover effects, floating buttons, smooth transitions
- **Modern Components**: Reusable, animated UI components

## 🛠 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icons

### Backend
- **Supabase** - Authentication and user management
- **MongoDB** - Database for listings, users, orders, analytics
- **Next.js API Routes** - Serverless API endpoints

### Additional Tools
- **Recharts** - Data visualization for admin analytics
- **Stripe** - Payment processing
- **React Hot Toast** - Notifications

## 📁 Project Structure

```
listaria/
├── README.md
├── package.json
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── .env.example
│
├── public/
│   ├── logo.png
│   ├── banner.png
│   └── favicon.ico
│
├── src/
│   ├── pages/
│   │   ├── index.tsx              # Home Page
│   │   ├── categories/
│   │   │   ├── cars.tsx
│   │   │   ├── devices.tsx
│   │   │   ├── thrifting.tsx
│   │   │   ├── electronics.tsx
│   │   │   └── books.tsx
│   │   ├── login.tsx              # Google Auth
│   │   ├── listing.tsx            # Listings Page
│   │   ├── delivery.tsx           # Delivery Tracking
│   │   ├── profile.tsx            # User Profile
│   │   ├── product/[id].tsx       # Product Details
│   │   ├── payment.tsx            # Payment Gateway
│   │   └── _app.tsx
│   │
│   ├── admin/                     # Admin Panel
│   │   ├── index.tsx              # Dashboard
│   │   ├── users.tsx              # User Management
│   │   ├── listings.tsx           # Product Management
│   │   ├── analytics.tsx          # Analytics & Charts
│   │   └── settings.tsx           # App Settings
│   │
│   ├── components/                # Reusable Components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── CategoryCard.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ChatBox.tsx
│   │   ├── AnimatedButton.tsx
│   │   └── AdminSidebar.tsx
│   │
│   ├── lib/                       # Utilities
│   │   ├── supabaseClient.ts      # Supabase setup
│   │   ├── mongodb.ts             # MongoDB connection
│   │   ├── auth.ts                # Auth middleware
│   │   ├── api.ts                 # API calls
│   │   └── AuthContext.tsx        # Auth context
│   │
│   ├── styles/
│   │   └── globals.css            # Global styles
│   │
│   └── utils/
│       ├── animations.ts          # Framer Motion presets
│       ├── constants.ts           # App constants
│       └── helpers.ts             # Utility functions
│
└── api/                           # API Routes
    ├── auth/
    │   └── [...supabase].ts
    ├── users/
    │   └── index.ts
    ├── products/
    │   ├── index.ts
    │   └── [id].ts
    ├── payments/
    │   └── stripe.ts
    └── analytics/
        └── index.ts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- MongoDB database
- Supabase account
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd listaria
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

   # MongoDB Configuration
   MONGODB_URI=mongodb://localhost:27017/listaria
   MONGODB_DB_NAME=listaria

   # Stripe Configuration
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
   STRIPE_SECRET_KEY=your_stripe_secret_key
   STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

   # App Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   NEXT_PUBLIC_APP_NAME=Listaria
   ```

4. **Set up Supabase**
   - Create a new Supabase project
   - Enable Google Authentication
   - Copy your project URL and anon key

5. **Set up MongoDB**
   - Create a MongoDB database
   - Update the MONGODB_URI in your .env.local

6. **Set up Stripe**
   - Create a Stripe account
   - Get your publishable and secret keys
   - Set up webhooks for payment processing

7. **Run the development server**
   ```bash
   npm run dev
   ```

8. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Design System

### Colors
- **Primary**: Blue gradient (#3B82F6 to #8B5CF6)
- **Secondary**: Pink gradient (#EC4899 to #F59E0B)
- **Accent**: Yellow gradient (#F59E0B to #EF4444)

### Animations
- **Page Transitions**: Smooth fade and slide effects
- **Hover Effects**: Scale, lift, and glow animations
- **Loading States**: Skeleton loaders and spinners
- **Micro-interactions**: Button presses, form validation

### Components
- **AnimatedButton**: Customizable button with multiple variants
- **ProductCard**: Animated product display cards
- **CategoryCard**: Interactive category navigation
- **ChatBox**: Real-time messaging interface
- **AdminSidebar**: Collapsible admin navigation

## 📱 Pages Overview

### Public Pages
- **Home**: Hero section, featured products, categories
- **Categories**: Cars, Devices, Thrifting, Electronics, Books
- **Listings**: Search and filter products
- **Product Details**: Full product view with chat
- **Login**: Google authentication
- **Profile**: User dashboard and settings
- **Delivery**: Order tracking and management
- **Payment**: Secure checkout process

### Admin Pages
- **Dashboard**: Analytics overview and key metrics
- **Users**: User management and role assignment
- **Listings**: Product approval and management
- **Analytics**: Revenue charts and user statistics
- **Settings**: App configuration and branding

## 🔧 API Endpoints

### Authentication
- `GET /api/auth/[...supabase]` - Supabase auth callback

### Users
- `GET /api/users` - Get users (admin only)
- `PUT /api/users/[id]` - Update user
- `DELETE /api/users/[id]` - Delete user

### Products
- `GET /api/products` - Get products
- `POST /api/products` - Create product
- `GET /api/products/[id]` - Get single product
- `PUT /api/products/[id]` - Update product
- `DELETE /api/products/[id]` - Delete product

### Payments
- `POST /api/payments/stripe` - Create payment intent
- `PUT /api/payments/stripe` - Confirm payment

### Analytics
- `GET /api/analytics` - Get analytics data (admin only)

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
- **Netlify**: Works with Next.js
- **Railway**: Great for full-stack apps
- **DigitalOcean**: VPS deployment

## 🛡 Security Features

- **Authentication**: Secure Google OAuth via Supabase
- **Authorization**: Role-based access control
- **Data Validation**: Input sanitization and validation
- **Payment Security**: PCI-compliant Stripe integration
- **API Protection**: Rate limiting and CORS

## 📊 Performance

- **Next.js 14**: Latest performance optimizations
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic route-based splitting
- **Caching**: API response caching
- **SEO**: Meta tags and structured data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information
4. Contact support

## 🎯 Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced search filters
- [ ] Push notifications
- [ ] Multi-language support
- [ ] AI-powered recommendations
- [ ] Video product listings
- [ ] Advanced analytics
- [ ] Social features

---

**Built with ❤️ using Next.js, TailwindCSS, and Framer Motion**
