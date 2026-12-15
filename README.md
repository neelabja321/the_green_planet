# The Green Planet

A premium, mobile-first botanical brand website built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React. It is a static frontend designed for Netlify and uses WhatsApp as its primary enquiry channel.

## What is included

- Immersive editorial homepage with plant categories, featured plants, garden services, articles, gallery, and clearly marked customer-content placeholders
- Searchable plant catalogue with category, sunlight, maintenance, and plant-type filters
- Product detail pages with multi-image galleries, lightbox, care information, and contextual WhatsApp messages
- Gardening services, knowledge centre, article, about, contact, delivery, privacy, and 404 pages
- Responsive mobile navigation and floating WhatsApp access on every route
- Local responsive WebP photography with graceful image fallbacks
- Route-level code splitting, reduced-motion support, semantic landmarks, metadata, sitemap, robots file, and Netlify SPA redirects
- Data-driven plants, categories, services, articles, testimonials, and gallery content

## Install and run

Requirements: a current Node.js LTS release and npm.

```powershell
npm install
npm run dev
```

Vite prints the local development URL. Stop the development server with `Ctrl+C`.

## Production build

```powershell
npm run lint
npm run build
```

The deployable output is generated in `dist/`. To inspect it locally:

```powershell
npm run preview
```

## Deploy to Netlify

### Netlify dashboard

1. Push the project to a Git repository.
2. In Netlify, choose **Add new site → Import an existing project**.
3. Select the repository.
4. Netlify reads `netlify.toml` automatically:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Deploy the site.

`netlify.toml` and `public/_redirects` both provide the SPA fallback, so refreshing a product or article route resolves to the React application.

### Before using the production domain

Replace `https://example.com` in `public/sitemap.xml` with the final domain. Update the public Open Graph image if needed. Add the final domain to any social profiles used in the business configuration.

## Update the WhatsApp number and business details

Edit only:

```text
src/config/business.js
```

Use the WhatsApp number in international format with digits only and no `+`, spaces, or hyphens:

```js
whatsappNumber: '919876543210'
```

All WhatsApp buttons use this central value through `src/utils/whatsapp.js`. Until a valid number is added, buttons open WhatsApp's generic share flow with the correct contextual message.

Add verified phone, email, address, and full social profile URLs in the same file. Empty social links are intentionally hidden instead of creating non-functional links.

## Add a new plant

1. Prepare each photograph as a WebP image.
2. Add the files to `public/images/plants/`. Clear, lowercase names work best, for example:

```text
public/images/plants/peace-lily-1.webp
public/images/plants/peace-lily-2.webp
```

3. Add one object to `src/data/plants.js`:

```js
{
  id: 'plant-011',
  slug: 'peace-lily',
  name: 'Peace Lily',
  category: 'indoor',
  shortDescription: 'An elegant indoor plant with deep green leaves.',
  description: 'Add the complete plant description here.',
  images: [
    '/images/plants/peace-lily-1.webp',
    '/images/plants/peace-lily-2.webp',
  ],
  sunlight: 'Bright Indirect Light',
  watering: 'Moderate',
  maintenance: 'Easy',
  type: 'Flowering',
  availability: 'available',
  featured: false,
  tags: ['Indoor', 'Flowering', 'Beginner Friendly'],
}
```

The plant automatically appears in catalogue search and filters. It also appears in its category. Set `featured: true` to include it in the homepage featured collection.

Use a unique `id` and URL-friendly `slug`. Do not add commercial amounts to product data or descriptions.

## Add multiple product photographs

Add as many paths as needed to the `images` array. The first image is the catalogue cover. All images appear in the detail gallery and lightbox.

For responsive loading, create the source file and run:

```powershell
python scripts/optimize_images.py
```

The script requires Pillow (`python -m pip install Pillow`). It optimizes the original and creates `-sm` and `-md` variants used automatically by `ImageWithFallback`.

If an image path is incorrect or temporarily unavailable, the website shows a styled botanical fallback without breaking the layout.

## Edit plant categories

Edit `src/data/categories.js`. A category `id` must exactly match the corresponding `category` value in plant records.

## Edit services

Edit `src/data/services.js`. Each service supports multiple images through its `images` array. The first two are used in the full service layout. Keep the `id` unique because it is also used as the service section link.

## Add or edit blog posts

Edit `src/data/blog.js`. Every post supports:

- A unique `slug` for the clean article URL
- Cover `image`
- Multiple `images`
- Detailed content sections with a heading and paragraph
- Category and read-time labels

The first image becomes the article hero. Later images are placed after matching content sections when available.

## Edit the gallery

Edit `src/data/gallery.js`. Add a unique ID, grouping category, short title, and local image path. The homepage lightbox updates automatically.

## Replace sample customer content

`src/data/testimonials.js` contains explicitly marked placeholders only. Replace them with genuine, approved customer comments and photographs. Set the names and locations only after customer permission. Do not publish the sample wording as a real testimonial.

## Image folders

Website images are served from `public/images/` so non-developers can use readable paths directly in data files. The intended groups are:

```text
public/images/
  hero/
  categories/
  plants/
  services/
  gallery/
  blog/
```

`src/assets/images/README.md` explains the mirrored source-image convention requested for future brand asset work. Demonstration image sources are documented in `IMAGE_CREDITS.md` (Unsplash) and `VERIFIED_PLANT_IMAGE_CREDITS.md` (Wikimedia Commons, with author and licence for each file). Some Commons licences, such as CC BY-SA, require visible credit to the author; replace these with your own nursery photographs before launch, or add a credits page.

## SEO and launch checklist

- Add the final WhatsApp number and verified contact information.
- Replace `example.com` in `public/sitemap.xml`.
- Replace demonstration photos with approved original nursery photography where available.
- Replace customer placeholders only with verified, consented content.
- Review the privacy-policy template for the final business and hosting setup.
- Verify delivery language against actual operating locations and courier arrangements.
- Run `npm run lint` and `npm run build` before deployment.
- Test WhatsApp links after inserting the real number.

## Project structure

```text
src/
  assets/images/       image-source guidance
  components/          shared UI and interaction components
  config/business.js   all editable business contact details
  data/                plants, categories, services, articles, gallery, testimonials
  hooks/               reusable browser behavior
  layouts/             shared site shell
  pages/               route components
  styles/              responsive design system
  utils/whatsapp.js    central WhatsApp URL and messages
public/
  images/              local optimized website images
  _redirects           Netlify SPA fallback
  robots.txt
  sitemap.xml
```

## Technology

- React and React Router
- Vite
- Tailwind CSS base pipeline with a custom brand design system
- Framer Motion for selective reveal and hero motion
- Lucide React icons
- No backend, database, authentication, CMS, or paid API
