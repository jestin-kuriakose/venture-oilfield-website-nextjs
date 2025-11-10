# Venture Oilfield Solutions Website

A modern, professional website for Venture Oilfield Solutions Retail and Wholesale Trading Company W.L.L., built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Multi-page Website**: Home, About, Products/Services, Gallery, and Contact pages
- **Responsive Design**: Mobile-first approach optimized for all devices
- **Modern UI**: Clean, professional design with brand colors (#FBBF2E and #E4412F)
- **Contact Form**: Integrated with Resend for email functionality
- **SEO Optimized**: Meta tags, OpenGraph, and structured data (JSON-LD)
- **Product Filtering**: Dynamic filtering and search on Products page
- **Gallery with Lightbox**: Image gallery with category filters and lightbox viewing
- **Smooth Animations**: Framer Motion animations throughout
- **Type-safe**: Full TypeScript implementation
- **Performance**: Optimized for fast loading and great user experience

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Shadcn/ui patterns
- **Animations**: Framer Motion
- **Form Handling**: React Hook Form + Zod validation
- **Email**: Resend
- **Image Gallery**: Yet Another React Lightbox

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Resend API key (for contact form)

### Installation

1. Clone or download this repository:

```bash
cd venture-website
```

2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Resend API key:

```env
RESEND_API_KEY=re_your_actual_api_key_here
CONTACT_EMAIL=sales@ventureoilfield.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

### Getting a Resend API Key

1. Sign up at [resend.com](https://resend.com)
2. Verify your domain (or use their testing domain for development)
3. Generate an API key from the dashboard
4. Add the key to your `.env.local` file

### Email Configuration

To use a custom "from" email address:

1. Verify your domain in Resend
2. Update the `from` field in `app/api/contact/route.ts`:

```typescript
from: "Contact Form <noreply@yourdomain.com>",
```

## Customization

### Updating Content

#### Company Information

Edit `lib/metadata.ts` to update:
- Site name and description
- Contact email
- SEO keywords

#### Products

Edit `lib/products.ts` to:
- Add/remove product categories
- Add/remove products
- Update product information

#### Gallery Images

Edit `lib/gallery.ts` to:
- Replace placeholder images with your actual photos
- Update image categories
- Add descriptions

### Updating Contact Details

1. **Footer**: Edit `components/layout/Footer.tsx`
2. **Contact Page**: Edit `components/contact/ContactInfo.tsx`
3. **Header**: Edit `components/layout/Header.tsx` (top bar)

Update the following placeholders:
- Phone number: `+XXX XXX XXXX`
- Address: `Your Business Address, City, Country`
- Business hours
- Social media links

### Brand Colors

The website uses your brand colors defined in `tailwind.config.ts`:
- Primary: `#FBBF2E` (Golden Yellow)
- Secondary: `#E4412F` (Red-Orange)

To modify colors, edit the color scales in `tailwind.config.ts`.

### Adding a Logo

1. Add your logo file to the `public` folder
2. Update the logo reference in:
   - `components/layout/Header.tsx`
   - `components/layout/Footer.tsx`
   - `lib/metadata.ts` (for SEO)

### Adding a Map

To add a Google Map to the Contact page:

1. Get your Google Maps embed code
2. Replace the placeholder in `components/contact/ContactInfo.tsx`

### Structured Data (SEO)

Update `components/StructuredData.tsx` with:
- Actual business address and coordinates
- Real phone number
- Social media profiles
- Business hours

## Building for Production

1. Build the application:

```bash
npm run build
```

2. Test the production build locally:

```bash
npm start
```

3. Deploy to your hosting platform (Vercel, Netlify, etc.)

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The site can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Digital Ocean
- Self-hosted with PM2/Docker

Make sure to:
- Set all environment variables
- Configure your custom domain
- Set up SSL certificate

## Project Structure

```
venture-website/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── gallery/           # Gallery page
│   ├── products/          # Products page
│   ├── api/               # API routes
│   │   └── contact/       # Contact form API
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── about/            # About page components
│   ├── contact/          # Contact page components
│   ├── gallery/          # Gallery components
│   ├── home/             # Home page components
│   ├── layout/           # Layout components
│   ├── products/         # Products components
│   └── ui/               # Reusable UI components
├── lib/                   # Utility functions and data
│   ├── gallery.ts        # Gallery images data
│   ├── metadata.ts       # SEO metadata helpers
│   ├── products.ts       # Products data
│   └── utils.ts          # Utility functions
├── public/               # Static assets
├── .env.local.example    # Environment variables template
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

## Adding New Pages

1. Create a new folder in `app/` (e.g., `app/services/`)
2. Add `page.tsx` in that folder
3. Update navigation in `components/layout/Header.tsx` and `Footer.tsx`
4. Add metadata using the `generateMetadata` helper

## Troubleshooting

### Contact Form Not Working

- Check that `RESEND_API_KEY` is set correctly
- Verify your domain in Resend dashboard
- Check browser console for errors
- Review API route logs

### Images Not Loading

- Ensure images are in the `public` folder or use valid URLs
- Check `next.config.js` for allowed image domains
- Verify image paths are correct

### Build Errors

- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`
- Ensure all dependencies are installed: `npm install`
- Check for TypeScript errors: `npm run lint`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

The website is optimized for performance with:
- Server-side rendering
- Image optimization
- Code splitting
- Lazy loading
- Minimal dependencies

## Security

- Form validation on both client and server
- Environment variables for sensitive data
- HTTPS recommended for production
- Content Security Policy headers recommended

## Support

For issues or questions:
- Check the Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)
- Review Tailwind CSS docs: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- Consult Resend documentation: [resend.com/docs](https://resend.com/docs)

## License

This project is proprietary and confidential for Venture Oilfield Solutions Retail and Wholesale Trading Company W.L.L.

## Credits

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide](https://lucide.dev/)
- Animations by [Framer Motion](https://www.framer.com/motion/)

---

**Note**: Remember to replace all placeholder content (images, contact details, addresses, etc.) with your actual company information before deploying to production.
