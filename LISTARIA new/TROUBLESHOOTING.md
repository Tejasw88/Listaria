# Troubleshooting Guide for Listaria

## Common Issues and Solutions

### 1. Node.js and npm Not Found

**Error**: `'npm' is not recognized as the name of a cmdlet, function, script file, or operable program`

**Solution**:
1. Download and install Node.js from https://nodejs.org/
2. Make sure to check "Add to PATH" during installation
3. Restart your terminal/command prompt
4. Verify installation: `node --version` and `npm --version`

### 2. TypeScript Errors

**Error**: `Cannot find module 'react' or its corresponding type declarations`

**Solution**:
1. Run the setup script: `./setup.sh` (Unix/Mac) or `setup.bat` (Windows)
2. Or manually install dependencies: `npm install`
3. If still having issues, try: `npm install --legacy-peer-deps`

### 3. Missing Dependencies

**Error**: Various module not found errors

**Solution**:
1. Delete `node_modules` folder and `package-lock.json`
2. Run `npm install` again
3. If using npm 7+, try: `npm install --legacy-peer-deps`

### 4. Environment Variables

**Error**: `process.env` variables are undefined

**Solution**:
1. Copy `.env.example` to `.env.local`
2. Fill in your actual API keys:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   MONGODB_URI=mongodb://localhost:27017/listaria
   STRIPE_SECRET_KEY=your_stripe_secret_key
   ```

### 5. Build Errors

**Error**: Build fails with TypeScript errors

**Solution**:
1. Check if all dependencies are installed: `npm list`
2. Try building with: `npm run build`
3. If TypeScript errors persist, temporarily set `"strict": false` in tsconfig.json

### 6. Development Server Issues

**Error**: `npm run dev` fails

**Solution**:
1. Make sure all dependencies are installed
2. Check if port 3000 is available
3. Try: `npm run dev -- --port 3001`
4. Clear Next.js cache: `rm -rf .next` (Unix/Mac) or `rmdir /s .next` (Windows)

### 7. Database Connection Issues

**Error**: MongoDB connection failed

**Solution**:
1. Make sure MongoDB is running locally or use MongoDB Atlas
2. Check your MONGODB_URI in .env.local
3. For local MongoDB: `mongod` (start MongoDB service)

### 8. Supabase Authentication Issues

**Error**: Supabase auth not working

**Solution**:
1. Create a Supabase project at https://supabase.com
2. Enable Google Authentication in Supabase dashboard
3. Update your .env.local with correct Supabase keys
4. Make sure redirect URLs are configured in Supabase

### 9. Stripe Payment Issues

**Error**: Stripe payments not working

**Solution**:
1. Create a Stripe account at https://stripe.com
2. Get your API keys from Stripe dashboard
3. Update STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY in .env.local
4. Make sure you're using test keys for development

## Quick Fix Commands

```bash
# Install dependencies
npm install

# Install with legacy peer deps (if having conflicts)
npm install --legacy-peer-deps

# Clear Next.js cache
rm -rf .next

# Clear npm cache
npm cache clean --force

# Reinstall everything
rm -rf node_modules package-lock.json
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## File Structure Check

Make sure your project has this structure:
```
listaria/
├── src/
│   ├── components/
│   ├── pages/
│   ├── lib/
│   ├── utils/
│   └── styles/
├── api/
├── public/
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
└── .env.local
```

## Still Having Issues?

1. Check the console for specific error messages
2. Make sure all required environment variables are set
3. Verify that all API services (Supabase, MongoDB, Stripe) are properly configured
4. Try running the project in a fresh terminal/command prompt
5. Check if your Node.js version is compatible (recommended: 18+)

## Getting Help

If you're still experiencing issues:
1. Check the error messages in your terminal
2. Look at the browser console for client-side errors
3. Verify your environment variables are correct
4. Make sure all external services are properly configured
