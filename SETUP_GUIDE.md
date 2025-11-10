# Quick Setup Guide for Venture Oilfield Solutions Website

## ✅ What's Been Built

Your modern, professional website for Venture Oilfield Solutions is complete with:

### Pages
1. **Home** - Hero section, services overview, why choose us, stats, and CTA
2. **About** - Company story, mission, vision, values, and certifications
3. **Products & Services** - Full product catalog with filtering and search
4. **Gallery** - Image gallery with category filters and lightbox
5. **Contact** - Contact form with Resend email integration + company info

### Features
- ✨ Modern, unique design with your brand colors (#FBBF2E and #E4412F)
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 Smooth animations throughout
- 🔍 SEO optimized with meta tags and structured data
- 📧 Working contact form (requires Resend API key)
- 🖼️ Interactive gallery with lightbox
- 🔎 Product search and filtering
- ♿ Accessible design with ARIA labels

## 🚀 Getting Started (3 Steps)

### Step 1: Set Up Environment Variables

Create a `.env.local` file:

```bash
RESEND_API_KEY=your_api_key_here
CONTACT_EMAIL=sales@ventureoilfield.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**Get your Resend API key:**
1. Sign up at https://resend.com
2. Go to API Keys section
3. Create a new API key
4. Copy it to your `.env.local` file

### Step 2: Run the Development Server

```bash
npm run dev
```

Open http://localhost:3000 to view the site.

### Step 3: Customize Content

Before going live, replace these placeholders:

#### Contact Information
- Phone: `+XXX XXX XXXX` → Your actual phone
- Address: `Your Business Address` → Your real address
- Update in: `components/layout/Footer.tsx` and `components/contact/ContactInfo.tsx`

#### Images
- Gallery images: Edit `lib/gallery.ts` with your actual photos
- Logo: Add to `public/` folder and update Header/Footer
- OG image: Add `public/og-image.jpg` for social sharing

#### Company Details
- Update business hours in `components/contact/ContactInfo.tsx`
- Add social media links in `components/layout/Footer.tsx`
- Update structured data in `components/StructuredData.tsx`

#### Content
- Products: Edit `lib/products.ts` to match your inventory
- About page content: Customize in `components/about/` files
- Update stats/numbers to reflect your company

## 📝 Important Files to Customize

| File | What to Update |
|------|---------------|
| `lib/products.ts` | Your actual product catalog |
| `lib/gallery.ts` | Your company photos |
| `components/layout/Footer.tsx` | Contact details, links |
| `components/contact/ContactInfo.tsx` | Address, phone, hours |
| `components/StructuredData.tsx` | SEO data, coordinates |
| `app/api/contact/route.ts` | Email "from" address (after domain verification) |

## 🎨 Design Notes

The website has a **unique design** distinct from Venus International:

- **Different navigation** - Top info bar + sticky nav with gradient logo badge
- **Unique hero** - Floating cards with animations vs static layout
- **Different cards** - Gradient icons, unique hover effects
- **Brand gradient** - Golden yellow to red-orange throughout
- **Geometric elements** - Decorative shapes and patterns
- **Different sections** - Stats counter, unique CTA design

## ⚙️ Resend Email Setup

For production (custom domain):

1. Add your domain in Resend dashboard
2. Add DNS records to verify domain
3. Update `app/api/contact/route.ts`:
   ```typescript
   from: "Contact Form <noreply@yourdomain.com>",
   ```

For testing, you can use Resend's default domain.

## 🚢 Deployment

### Deploy to Vercel (Easiest)

1. Push code to GitHub
2. Import project at https://vercel.com
3. Add environment variables in Vercel dashboard:
   - `RESEND_API_KEY`
   - `CONTACT_EMAIL`
   - `NEXT_PUBLIC_SITE_URL` (your domain)
4. Deploy!

### Deploy to Other Platforms

Works with: Netlify, AWS Amplify, Digital Ocean, self-hosted

Requirements:
- Node.js 18+
- Set environment variables
- Run `npm run build` and `npm start`

## 📦 Project Structure

```
venture-website/
├── app/              # Pages (Home, About, Products, Gallery, Contact)
├── components/       # React components organized by page
├── lib/             # Data files (products, gallery, metadata)
├── public/          # Static files (add your images here)
└── .env.local       # Environment variables (create this)
```

## 🐛 Troubleshooting

**Build failed with "no space left on device":**
- Free up disk space on your computer
- Clear `.next` folder: Delete it and try again

**Contact form not working:**
- Check `.env.local` has correct `RESEND_API_KEY`
- Verify API key is active in Resend dashboard
- Check browser console for errors

**TypeScript errors:**
- Run `npm install` to ensure all dependencies are installed
- Run `npx tsc --noEmit` to check for type errors

## 📚 Additional Resources

- [Full README](./README.md) - Complete documentation
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Resend Docs](https://resend.com/docs)

## ✨ Next Steps

1. ✅ Set up `.env.local` with Resend API key
2. ✅ Run `npm run dev` to preview
3. ✅ Replace placeholder content with your real data
4. ✅ Add your actual product photos and company images
5. ✅ Test the contact form
6. ✅ Deploy to production

---

**Need help?** Check the full [README.md](./README.md) for detailed instructions.
