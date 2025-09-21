const fs = require('fs');
const path = require('path');

// Files to fix
const filesToFix = [
  'src/pages/login.tsx',
  'src/pages/listing.tsx',
  'src/pages/profile.tsx',
  'src/pages/delivery.tsx',
  'src/pages/payment.tsx',
  'src/pages/categories/cars.tsx',
  'src/pages/categories/devices.tsx',
  'src/pages/categories/thrifting.tsx',
  'src/pages/categories/electronics.tsx',
  'src/pages/categories/books.tsx',
  'src/pages/product/[id].tsx',
  'src/pages/admin/index.tsx',
  'src/pages/admin/users.tsx',
  'src/pages/admin/listings.tsx',
  'src/pages/admin/analytics.tsx',
  'src/pages/admin/settings.tsx',
  'src/pages/_app.tsx',
  'src/lib/AuthContext.tsx',
  'api/users/index.ts',
  'api/products/index.ts',
  'api/products/[id].ts',
  'api/analytics/index.ts'
];

// Import mappings
const importMappings = [
  { from: '@/components/', to: '../components/' },
  { from: '@/lib/', to: '../lib/' },
  { from: '@/utils/', to: '../utils/' },
  { from: '@/styles/', to: '../styles/' },
  { from: '@/types/', to: '../types/' }
];

function fixImportsInFile(filePath) {
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  importMappings.forEach(mapping => {
    const regex = new RegExp(mapping.from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    if (content.includes(mapping.from)) {
      content = content.replace(regex, mapping.to);
      modified = true;
    }
  });

  if (modified) {
    fs.writeFileSync(filePath, content);
    console.log(`Fixed imports in: ${filePath}`);
  } else {
    console.log(`No imports to fix in: ${filePath}`);
  }
}

console.log('Fixing import paths...');

filesToFix.forEach(file => {
  fixImportsInFile(file);
});

console.log('Import fixing complete!');
