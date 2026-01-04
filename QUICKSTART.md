# Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Setup Steps

1. **Install Dependencies**
   ```bash
   cd front
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:3000`

## Project Structure Overview

### Key Pages to Explore

1. **Landing Page** - `/`
   - Full marketing site with hero, features, FAQ
   - Glassmorphism design showcase

2. **User Dashboard** - `/dashboard`
   - Requires authentication (currently mock)
   - Shows user stats and activity

3. **Workers Listing** - `/workers`
   - Browse and filter professionals
   - Default filter: Lawyers

4. **AI Assistant** - `/ai-tutor`
   - Chat-based legal Q&A interface
   - Mock AI responses

5. **Admin Dashboard** - `/admin/dashboard`
   - Analytics with charts
   - User and worker management

## Component Usage Examples

### Button
```tsx
import Button from '@/components/ui/Button'

<Button variant="primary" size="lg" onClick={handleClick}>
  Click Me
</Button>
```

### Card
```tsx
import Card from '@/components/ui/Card'

<Card hover>
  <h2>Card Title</h2>
  <p>Card content</p>
</Card>
```

### Modal
```tsx
import Modal from '@/components/ui/Modal'

<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Modal Title">
  <p>Modal content</p>
</Modal>
```

## Customization

### Colors
Edit `tailwind.config.ts` to change color scheme:
```ts
colors: {
  primary: '#1E3A8A',
  accent: '#3B82F6',
  // ...
}
```

### Glassmorphism
Adjust glass effects in `app/globals.css`:
```css
.glass {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  /* ... */
}
```

## Next Steps

1. **Connect Backend API**
   - Update API endpoints in components
   - Implement authentication
   - Add data fetching

2. **Add State Management**
   - Zustand store is ready at `store/useAuthStore.ts`
   - Extend for other state needs

3. **Environment Variables**
   - Create `.env.local` for API URLs
   - Add authentication keys

4. **Testing**
   - Add unit tests
   - Add integration tests
   - E2E testing setup

## Troubleshooting

### TypeScript Errors
If you see React type errors, ensure:
- `npm install` has been run
- TypeScript version matches package.json
- Restart your IDE/editor

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Styling Issues
- Ensure Tailwind CSS is properly configured
- Check `tailwind.config.ts` paths
- Verify `globals.css` imports

## Support

For issues or questions, refer to:
- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/

