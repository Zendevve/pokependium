# 🎮 Modern Pokédex Web Application

A beautiful, feature-rich Pokédex built with Next.js 15, TypeScript, and the PokeAPI. Experience all 1000+ Pokémon with a modern, professional interface designed for both casual fans and competitive players.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## ✨ Features

### 🎯 Core Features
- **Modern UI/UX** - Clean, professional design with smooth animations
- **1000+ Pokémon** - Complete Pokédex from Gen I to Gen IX
- **Real-time Search** - Instant search by name or number
- **Advanced Filtering** - Filter by generation, type, and sort options
- **Responsive Design** - Perfect on mobile, tablet, and desktop (up to 5-column grid)

### 📊 Strategic Tools
- **Stat Comparison** - Side-by-side Pokémon comparison
- **Type Effectiveness** - Complete type matchup calculator
- **Evolution Chains** - Visual evolution paths with methods
- **Ability Details** - Interactive tooltips with full descriptions
- **Base Stats** - Animated stat bars with color coding

### 🌟 Premium Features
- **Shiny Sprites** - Toggle between normal and shiny forms
- **Quick Preview** - Hover cards to see stats instantly
- **Favorites System** - Save and export your collection
- **Loading Skeletons** - Modern loading states
- **Toast Notifications** - Instant feedback on actions
- **Compare Mode** - Detailed stat comparisons

## 🚀 Demo

**Live Demo**: [View on GitHub Pages](https://zendevve.github.io/pokependium/)

### Screenshots
- **Main View**: Browse all Pokémon in a modern grid
- **Detail View**: Comprehensive stats, abilities, and evolution chains
- **Compare Mode**: Side-by-side stat comparison
- **Favorites**: Manage your collection with export functionality

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5.0
- **Styling**: TailwindCSS v4
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **API**: PokeAPI v2
- **Icons**: Lucide React
- **HTTP Client**: Axios

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Zendevve/pokependium.git
   cd pokependium
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

### Deploy to GitHub Pages

This project is configured for automatic deployment to GitHub Pages:

1. **Enable GitHub Pages** in your repository settings (Settings → Pages → Source: GitHub Actions)
2. **Push to main branch** - Deployment happens automatically
3. **Access your site** at `https://zendevve.github.io/pokependium/`

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## 📁 Project Structure

```
pokedex-app/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Main application page
│   └── globals.css          # Global styles
├── components/
│   ├── layout/              # Layout components
│   │   └── navbar.tsx       # Navigation bar
│   ├── pokemon/             # Pokémon components
│   │   ├── pokemon-card.tsx
│   │   ├── pokemon-list.tsx
│   │   ├── pokemon-detail.tsx
│   │   ├── pokemon-compare.tsx
│   │   ├── evolution-chain.tsx
│   │   ├── type-effectiveness.tsx
│   │   ├── ability-tooltip.tsx
│   │   ├── stats-preview-tooltip.tsx
│   │   ├── favorites-view.tsx
│   │   ├── search-bar.tsx
│   │   └── pokemon-filters.tsx
│   └── ui/                  # Reusable UI components
│       ├── type-badge.tsx
│       └── skeleton.tsx
├── lib/
│   ├── api/                 # API service layer
│   │   └── pokeapi.ts
│   ├── contexts/            # React contexts
│   │   └── toast-context.tsx
│   ├── providers/           # React providers
│   │   └── query-provider.tsx
│   ├── store/               # Zustand stores
│   │   ├── favorites.ts
│   │   └── compare.ts
│   └── utils/               # Utility functions
│       ├── utils.ts
│       └── type-effectiveness.ts
├── types/
│   └── pokemon.ts           # TypeScript definitions
└── public/                  # Static assets
```

## 🎮 Usage

### Browsing Pokémon
- Scroll through the grid of Pokémon cards
- Use pagination controls to navigate pages
- Hover over cards to see quick stats preview

### Searching & Filtering
- Type in the search bar to find Pokémon by name or number
- Use filters to narrow by generation (I-IX) or type
- Sort alphabetically or by Pokédex number

### Viewing Details
- Click any Pokémon card to open detailed view
- Toggle shiny sprites with the button
- View evolution chains, type effectiveness, and abilities
- Navigate between Pokémon with Previous/Next buttons

### Comparing Pokémon
- Click the compare icon on up to 2 Pokémon cards
- Open comparison view from the navbar
- See stat differences with visual indicators
- Swap positions or remove Pokémon as needed

### Managing Favorites
- Click the heart icon to add/remove favorites
- Access favorites from the navbar
- Export your collection as JSON
- View statistics about your favorites

## 🎨 Key Features Explained

### Type Effectiveness Calculator
Displays complete type matchup information:
- **Immune** (0×) - No damage
- **Double Resistant** (¼×) - Quarter damage  
- **Resistant** (½×) - Half damage
- **Weak** (2×) - Double damage
- **Double Weak** (4×) - Quadruple damage

### Evolution Chains
- Visual tree showing all evolution stages
- Evolution methods clearly displayed (level, stones, trade, etc.)
- Clickable stages to navigate
- Handles complex chains (e.g., Eevee's 8 evolutions)

### Quick Stats Preview
Hover over any card to instantly see:
- All 6 base stats
- Total stat value
- Abilities
- Height and weight

## 🔧 Configuration

### Environment Variables
No environment variables required! The app uses the public PokeAPI.

### Customization
- Edit `app/globals.css` for theme colors
- Modify type colors in `:root` variables
- Adjust grid columns in `pokemon-list.tsx`

## 📊 Performance

- **React Query Caching**: 24-hour stale time for API data
- **Image Optimization**: Next.js Image component
- **Code Splitting**: Automatic with Next.js App Router
- **Loading States**: Skeleton screens for perceived performance
- **Debounced Search**: 300ms delay for search input

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [PokeAPI](https://pokeapi.co/) - Comprehensive Pokémon data API
- [Next.js](https://nextjs.org/) - React framework
- [TailwindCSS](https://tailwindcss.com/) - Utility-first CSS
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- The Pokémon Company - Creating this amazing universe

## 📧 Contact

- **GitHub**: [@Zendevve](https://github.com/Zendevve)
- **Project Link**: [https://github.com/Zendevve/pokependium](https://github.com/Zendevve/pokependium)

## ⭐ Star History

If you find this project useful, please consider giving it a star!

---

**Built with ❤️ for Pokémon fans by Pokémon fans**
