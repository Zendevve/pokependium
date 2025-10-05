# Pokédex Web Application 🔴⚪

An authentic, interactive digital Pokédex that replicates the look and feel of the iconic in-game device. Built with Next.js 15, TypeScript, and the PokeAPI.

![Pokédex Preview](https://img.shields.io/badge/Pokemon-Pokedex-DC0A2D?style=for-the-badge&logo=pokemon&logoColor=white)

## ✨ Features

### Core Features (MVP - Phase 1)
- ✅ **Authentic Pokédex UI** - Classic Gen 3-inspired design with animated LED indicators
- ✅ **Pokémon List View** - Browse all Pokémon with beautiful cards showing sprites and types
- ✅ **Search Functionality** - Real-time search by name or Pokédex number
- ✅ **Detailed Pokémon View** - Comprehensive information including:
  - Official artwork and sprites
  - Base stats with animated progress bars
  - Abilities (regular and hidden)
  - Pokédex entries
  - Physical characteristics (height, weight)
  - Gender ratios
  - Type badges with authentic colors
- ✅ **Favorites System** - Mark and save your favorite Pokémon (persisted in localStorage)
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ✅ **Smooth Animations** - Framer Motion powered transitions

### Technical Features
- ⚡ **Fast Performance** - React Query caching with 24-hour stale time
- 🎨 **Modern UI** - TailwindCSS v4 with custom Pokédex color palette
- 🔄 **Pagination** - Efficient data loading with 20 Pokémon per page
- 🎯 **Type Safety** - Full TypeScript support with comprehensive type definitions
- 📦 **Optimized Images** - Next.js Image optimization for sprites and artwork

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pokedex-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS v4
- **State Management:** Zustand (favorites)
- **Data Fetching:** TanStack Query (React Query)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **API:** PokeAPI (https://pokeapi.co)

## 📁 Project Structure

```
pokedex-app/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main Pokédex page
│   └── globals.css        # Global styles & Pokédex theme
├── components/
│   ├── pokedex/           # Pokédex device components
│   │   └── pokedex-frame.tsx
│   ├── pokemon/           # Pokémon-specific components
│   │   ├── pokemon-card.tsx
│   │   ├── pokemon-list.tsx
│   │   ├── pokemon-detail.tsx
│   │   └── search-bar.tsx
│   └── ui/                # Reusable UI components
│       └── type-badge.tsx
├── lib/
│   ├── api/               # API service layer
│   │   └── pokeapi.ts
│   ├── providers/         # React providers
│   │   └── query-provider.tsx
│   ├── store/             # Zustand stores
│   │   └── favorites.ts
│   └── utils.ts           # Utility functions
├── types/
│   └── pokemon.ts         # TypeScript type definitions
└── public/                # Static assets
```

## 🎮 Usage

### Browsing Pokémon
- Scroll through the paginated list of Pokémon
- Use "Previous" and "Next" buttons to navigate pages
- Click on any Pokémon card to view detailed information

### Searching Pokémon
- Type in the search bar to find Pokémon by name or number
- Results update in real-time as you type
- Clear search to return to browse mode

### Viewing Details
- Click any Pokémon to open the detail modal
- Navigate between Pokémon using "Previous" and "Next" buttons
- Click the heart icon to add/remove from favorites
- Press "X" or click outside the modal to close

### Favorites
- Click the heart icon on any Pokémon card or detail view
- Your favorites are saved locally and persist across sessions

## 🎨 Design Philosophy

The design is inspired by the classic Generation III Pokédex, featuring:
- **Authentic Color Palette** - Pokédex Red (#DC0A2D) and Blue (#3B4CCA)
- **Type Colors** - All 18 Pokémon type colors accurately represented
- **Retro Elements** - LED indicators, CRT screen effects, D-pad controls
- **Modern UX** - Smooth animations, responsive design, intuitive interactions

## 🔮 Roadmap

See [PRD.md](../PRD.md) for the complete product roadmap.

### Phase 2 (Planned)
- Evolution chain visualization
- Type effectiveness chart
- Advanced filtering (by generation, type, region)
- Move details

### Phase 3 (Planned)
- Sound effects and Pokémon cries
- Pokémon comparison mode
- PWA support for offline usage
- Performance optimizations

### Phase 4 (Future)
- Team builder
- Dark mode toggle
- Multiple language support
- Pokémon quizzes and games

## 📚 API Reference

This project uses the [PokeAPI](https://pokeapi.co/) - a free RESTful Pokémon API.

Key endpoints used:
- `/pokemon/{id}` - Pokémon data
- `/pokemon-species/{id}` - Species data and Pokédex entries
- `/evolution-chain/{id}` - Evolution information
- `/ability/{id}` - Ability details
- `/type/{id}` - Type information

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is for educational purposes. Pokémon and Pokémon character names are trademarks of Nintendo.

## 🙏 Acknowledgments

- [PokeAPI](https://pokeapi.co/) for providing the comprehensive Pokémon data
- [Next.js](https://nextjs.org/) team for the amazing framework
- The Pokémon Company for creating this amazing universe
- All contributors and Pokémon fans worldwide

---

**Built with ❤️ by Pokémon fans, for Pokémon fans**
