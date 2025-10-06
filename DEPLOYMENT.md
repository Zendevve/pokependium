# GitHub Pages Deployment Guide

This Pokédex app is configured for automatic deployment to GitHub Pages.

## Setup Instructions

### 1. Enable GitHub Pages

1. Go to your repository on GitHub
2. Navigate to **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**

### 2. Push to Main Branch

The app will automatically deploy when you push to the `main` branch:

```bash
git add .
git commit -m "Deploy to GitHub Pages"
git push origin main
```

### 3. Access Your Site

After deployment completes (2-3 minutes), your site will be available at:
```
https://<your-username>.github.io/<repository-name>/
```

## Configuration Details

### Next.js Configuration (`next.config.ts`)
- **output**: `'export'` - Enables static HTML export
- **basePath**: Set dynamically based on repository name
- **images.unoptimized**: `true` - Required for static export

### GitHub Actions Workflow (`.github/workflows/deploy.yml`)
- Triggers on push to `main` branch
- Builds the Next.js app with static export
- Deploys to GitHub Pages automatically

### Build Process
1. Install dependencies with `npm ci`
2. Build static site with `npm run build`
3. Output generated in `./out` directory
4. Uploaded and deployed to GitHub Pages

## Local Testing

Test the production build locally:

```bash
# Build the static site
npm run build

# Serve the out directory (requires a static server)
npx serve out
```

## Troubleshooting

### Build Fails
- Check that all dependencies are installed: `npm install`
- Verify TypeScript compilation: `npx tsc --noEmit`
- Check build logs in GitHub Actions tab

### 404 Errors
- Ensure GitHub Pages is enabled in repository settings
- Verify the basePath matches your repository name
- Check that `.nojekyll` file exists in `public/` directory

### Images Not Loading
- Verify `images.unoptimized: true` is set in `next.config.ts`
- Check that image URLs are absolute or properly prefixed

## Manual Deployment

If you prefer manual deployment:

```bash
# Build the site
npm run build

# The static files are in the 'out' directory
# Deploy these files to any static hosting service
```

## Environment Variables

For custom base paths, set:
```bash
NEXT_PUBLIC_BASE_PATH=/your-custom-path
```

## Notes

- The app uses client-side routing (Next.js App Router)
- All data is fetched from PokeAPI at runtime
- No server-side rendering (SSR) - fully static
- Supports all modern browsers with JavaScript enabled
