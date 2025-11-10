# Image Management Guide

## Where to Store Images

All images for your website should be placed in the `public` folder. This makes them accessible at the root URL of your site.

### Current Images

The following images are already in place:

1. **logo.png** (491 x 504px) - Company logo with transparent background
   - Used in: Header, Footer
   - Location: `/public/logo.png`
   - Accessed as: `/logo.png`

2. **home.png** (1378 x 916px) - Oil field industry/factory image
   - Used in: Home page hero section
   - Location: `/public/home.png`
   - Accessed as: `/home.png`

3. **pipe-fittings.png** - Pipe fittings product image (if you've added it)
   - Used in: Products page for pipe fittings category
   - Location: `/public/pipe-fittings.png`
   - Accessed as: `/pipe-fittings.png`

## Adding New Images

### Step 1: Place Image in Public Folder

Save your images to the `public` folder:

```
venture-website/
└── public/
    ├── logo.png
    ├── home.png
    ├── pipe-fittings.png
    ├── valves.png          (add your image here)
    ├── electrical.png      (add your image here)
    └── ... (other images)
```

### Step 2: Reference Images in Code

In your components, reference images using the path starting with `/`:

```tsx
<Image
  src="/your-image.png"
  alt="Description of image"
  width={800}
  height={600}
/>
```

## Recommended Images to Add

### Product Category Images

Add images for each product category (recommended size: 800x600px or similar aspect ratio):

- **Valves**: `/public/valves.png`
- **Electrical Products**: `/public/electrical.png`
- **Oil Field Items**: `/public/oilfield.png`
- **Instrumentation**: `/public/instrumentation.png`
- **Safety Products**: `/public/safety.png`

### Gallery Images

For the gallery page, add images to the `public` folder with descriptive names:

- `/public/gallery/operations-1.jpg`
- `/public/gallery/operations-2.jpg`
- `/public/gallery/facilities-1.jpg`
- `/public/gallery/products-1.jpg`
- etc.

Then update `lib/gallery.ts` to reference these images:

```typescript
{
  id: "ops-001",
  src: "/gallery/operations-1.jpg",
  alt: "Drilling operations",
  category: "operations",
  title: "Offshore Drilling Operations",
}
```

### OG Image (Social Sharing)

Create an Open Graph image for social media sharing:

- **Filename**: `og-image.jpg`
- **Size**: 1200 x 630px
- **Location**: `/public/og-image.jpg`
- **Content**: Company logo + tagline or branded image

## Image Optimization Tips

1. **Format**: Use WebP for best compression, or JPEG/PNG
2. **Size**: Optimize images before uploading (use tools like TinyPNG)
3. **Dimensions**:
   - Logo: 400-600px wide
   - Hero images: 1200-1920px wide
   - Product images: 600-800px wide
   - Thumbnails: 400px wide
   - OG image: exactly 1200x630px

4. **File naming**: Use descriptive, lowercase names with hyphens:
   - ✅ `drilling-equipment.jpg`
   - ❌ `IMG_1234.jpg`

## Using Images in Components

### Next.js Image Component

```tsx
import Image from "next/image";

<Image
  src="/your-image.png"
  alt="Descriptive alt text"
  width={800}
  height={600}
  // Or use fill for responsive:
  fill
  className="object-cover"
/>
```

### Product Category Images

Update in `lib/products.ts`:

```typescript
export const categoryInfo: Record<ProductCategory, { name: string; description: string; image?: string }> = {
  "pipe-fittings": {
    name: "Pipe Fittings",
    description: "...",
    image: "/pipe-fittings.png",  // Your image here
  },
  valves: {
    name: "Valves",
    description: "...",
    image: "/valves.png",  // Add image path
  },
  // ... etc
};
```

## Current Image Usage

| Image | Location | Used In |
|-------|----------|---------|
| logo.png | /public/logo.png | Header, Footer |
| home.png | /public/home.png | Home page hero |
| pipe-fittings.png | /public/pipe-fittings.png | Products page (pipe fittings) |

## Next Steps

1. ✅ Logo and home image are already set up
2. Add product category images to `/public/`
3. Add gallery images to `/public/gallery/`
4. Update `lib/gallery.ts` with real image paths
5. Update `lib/products.ts` to add image paths for other categories
6. Create and add OG image for social sharing

---

**Note**: The `/public` folder is special in Next.js - files in it are served at the root URL. Never reference images with `/public/image.png`, always use `/image.png`.
