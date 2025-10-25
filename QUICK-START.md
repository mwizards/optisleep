# 🚀 Quick Start Guide

## 5-Minute Setup

### 1. Install & Run

```bash
npm install
npm run dev
```

Visit: [http://localhost:5173](http://localhost:5173)

### 2. Customize Your Product

Edit `src/lib/data/product-mock.ts`:

```typescript
export const mockProduct: Product = {
  name: 'Your Product Name',
  price: { amount: 49.99, currency: 'USD' },
  // Update all fields...
};
```

### 3. Update Brand Colors

Edit `src/index.css` CSS variables:

```css
:root {
  --brand-terracotta: 16 65% 55%;  /* Main CTA color */
  --brand-sage: 145 15% 55%;       /* Accent color */
  --brand-forest: 160 30% 25%;     /* Dark accent */
  /* etc. */
}
```

### 4. Deploy to Vercel

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo>
git push -u origin main

# Deploy to Vercel
vercel deploy
```

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/pages/ProductPage.tsx` | Main PDP page |
| `src/lib/data/product-mock.ts` | Product data |
| `src/components/pdp/*` | All PDP components |
| `src/index.css` | Design tokens |
| `tailwind.config.ts` | Tailwind config |

---

## 🎨 Component Usage

```typescript
import { HeroPDP } from '@/components/pdp/HeroPDP';

<HeroPDP
  name="Product Name"
  tagline="Tagline here"
  description="Description..."
  price={{ amount: 49.99, currency: 'USD' }}
  image="/hero.jpg"
  onAddToCart={() => console.log('Added!')}
/>
```

---

## 🔗 Integrate Shopify

```typescript
const handleAddToCart = async () => {
  const response = await fetch('/api/shopify/cart/add', {
    method: 'POST',
    body: JSON.stringify({
      variantId: product.shopify.variantId,
      quantity: 1,
    }),
  });

  // Redirect to checkout
  window.location.href = response.checkout_url;
};
```

---

## 📚 Full Documentation

See [PREMIUM-PDP-GUIDE.md](./PREMIUM-PDP-GUIDE.md) for complete documentation.

---

**Built with ❤️ using React + Tailwind + shadcn/ui**
