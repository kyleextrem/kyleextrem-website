# kyleextrem.com

Personal site for Kyle Extrem — Next.js 16, TypeScript, Tailwind CSS, Sanity CMS. Deploy on [Vercel](https://vercel.com).

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your Sanity project details:

```bash
cp .env.example .env.local
```

See [sanity/MIGRATION.md](./sanity/MIGRATION.md) for detailed Sanity setup instructions.

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Sanity CMS

The blog is powered by Sanity CMS. Access the Studio at `/studio`.

- **Local**: [http://localhost:3000/studio](http://localhost:3000/studio)
- **Production**: [https://www.kyleextrem.com/studio](https://www.kyleextrem.com/studio)

For complete setup instructions, including:
- Creating a Sanity project
- Configuring CORS origins
- Setting up revalidation webhooks
- Importing seed data

See [sanity/MIGRATION.md](./sanity/MIGRATION.md).

## Configuration

Site-wide settings are in `lib/config/site.ts`:
- URLs for businesses
- Social media links
- Statistics (subscribers, open rates)
- HubSpot form IDs

## Content

### Blog Posts

Managed through Sanity Studio at `/studio`. Posts support:
- Rich text with Portable Text
- Images with alt text
- Code blocks
- Tags
- SEO overrides

### Profile Photo

Add your profile photo at `public/kyle.jpg` or `public/photos/kyle.jpeg`.

## Deploy

### Vercel

1. Push to GitHub
2. Import the repo in Vercel
3. Add environment variables (see `.env.example`)
4. Deploy

Set the production domain to `kyleextrem.com` in the Vercel project settings.

### Environment Variables Required

- `NEXT_PUBLIC_SANITY_PROJECT_ID` - Your Sanity project ID
- `NEXT_PUBLIC_SANITY_DATASET` - Your Sanity dataset (usually "production")
- `SANITY_REVALIDATE_SECRET` - Secret for webhook revalidation

## Features

- ✅ Sanity CMS with embedded Studio
- ✅ Blog with RSS feed
- ✅ ISR with on-demand revalidation
- ✅ SEO-optimized (metadata, sitemap, robots.txt)
- ✅ OG images
- ✅ Dark mode
- ✅ HubSpot form integration
- ✅ beehiiv newsletter integration
- ✅ Responsive design
