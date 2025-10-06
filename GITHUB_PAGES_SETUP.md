# 🚀 Quick GitHub Pages Setup

## Step-by-Step Guide

### 1. Create GitHub Repository

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Pokédex app ready for deployment"

# Create repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### 2. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top menu)
3. Scroll to **Pages** (left sidebar)
4. Under **Source**, select **GitHub Actions**
5. Save (if prompted)

### 3. Automatic Deployment

The GitHub Actions workflow will automatically:
- ✅ Trigger on every push to `main` branch
- ✅ Install dependencies
- ✅ Build the static site
- ✅ Deploy to GitHub Pages

**First deployment takes 2-3 minutes.**

### 4. Access Your Site

Your Pokédex will be live at:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

### 5. Monitor Deployment

- Go to **Actions** tab in your repository
- Watch the deployment progress
- Green checkmark = successful deployment ✅
- Red X = build failed ❌ (check logs)

## 🔧 Configuration Files Created

- ✅ `.github/workflows/deploy.yml` - GitHub Actions workflow
- ✅ `next.config.ts` - Configured for static export
- ✅ `public/.nojekyll` - Prevents Jekyll processing
- ✅ `package.json` - Updated build scripts

## 🎯 What Happens on Push

```
Push to main
    ↓
GitHub Actions triggered
    ↓
npm install
    ↓
npm run build (creates /out directory)
    ↓
Deploy /out to GitHub Pages
    ↓
Site live! 🎉
```

## 🐛 Troubleshooting

### Build Fails
**Check the Actions tab for error logs**
- Ensure all dependencies are in `package.json`
- Verify TypeScript compiles: `npx tsc --noEmit`
- Test build locally: `npm run build`

### 404 Error on Site
**Verify GitHub Pages settings**
- Settings → Pages → Source should be "GitHub Actions"
- Check that deployment completed successfully (Actions tab)
- Wait 2-3 minutes after first deployment

### Images Not Loading
**Already configured!**
- `images.unoptimized: true` is set
- Remote patterns configured for PokeAPI

### Base Path Issues
**Automatic configuration**
- `basePath` is set dynamically in workflow
- Uses repository name automatically

## 📝 Making Updates

```bash
# Make your changes
git add .
git commit -m "Update: description of changes"
git push origin main

# Deployment happens automatically!
# Check Actions tab to monitor progress
```

## 🎨 Custom Domain (Optional)

To use a custom domain:

1. Add `CNAME` file to `public/` directory:
   ```
   your-domain.com
   ```

2. Configure DNS with your domain provider:
   ```
   Type: CNAME
   Name: www (or @)
   Value: YOUR_USERNAME.github.io
   ```

3. In GitHub Settings → Pages:
   - Enter your custom domain
   - Enable "Enforce HTTPS"

## ✅ Verification Checklist

- [ ] Repository created on GitHub
- [ ] Code pushed to `main` branch
- [ ] GitHub Pages enabled (Settings → Pages)
- [ ] Source set to "GitHub Actions"
- [ ] First deployment completed (Actions tab)
- [ ] Site accessible at GitHub Pages URL
- [ ] Search functionality works
- [ ] Filters work correctly
- [ ] Pokémon details load properly

## 🎉 Success!

Your Pokédex is now live and will auto-deploy on every push to main!

**Share your live site:**
- Add the URL to your repository description
- Update README.md with your actual GitHub username
- Share with the Pokémon community! 🎮

---

**Need help?** Check [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed information.
