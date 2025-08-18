# Clash Pick & Ban Arena (CPBA)

A modern web application for Clash of Clans players to randomize their battle setups and take on community challenges. Built with React, TypeScript, and Tailwind CSS.

![Clash Arena](https://img.shields.io/badge/React-18.3.1-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-blue?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.4.19-purple?style=for-the-badge&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- **🏠 Home Page**: Beautiful landing page with game mode selection
- **🎲 Randomizer**: Spin wheel to randomly select units for picks and bans
- **🎯 Challenges**: Community-driven challenges with different difficulty levels
- **⚔️ Latest Units**: All current Clash of Clans units including:
  - Elixir & Dark Elixir Troops
  - Super Troops
  - Heroes (Barbarian King, Archer Queen, Grand Warden, Royal Champion, Minion Prince)
  - Siege Machines
  - Hero Equipment
  - All Spells

## 🚀 Live Demo

[Deploy your own instance](#deployment) or visit the live demo (coming soon)

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **UI**: Tailwind CSS + Radix UI components
- **Animations**: Framer Motion
- **Routing**: Wouter
- **State Management**: React Query (for future API integration)
- **Styling**: Tailwind CSS with custom gaming theme

## 📦 Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Quick Start

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/clash-pick-and-ban-arena.git
cd clash-pick-and-ban-arena
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Build for Production

```bash
npm run build
```

This creates a `dist` folder ready for deployment.

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy to Vercel**
- Go to [vercel.com](https://vercel.com)
- Import your GitHub repository
- Vercel will automatically detect the Vite configuration
- Deploy with one click!

### Netlify

1. **Build the project**
```bash
npm run build
```

2. **Deploy to Netlify**
- Go to [netlify.com](https://netlify.com)
- Drag and drop the `dist` folder
- Or connect your GitHub repository for automatic deployments

### GitHub Pages

1. **Add to package.json**
```json
{
  "homepage": "https://yourusername.github.io/repository-name",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

2. **Install gh-pages**
```bash
npm install --save-dev gh-pages
```

3. **Deploy**
```bash
npm run deploy
```

### Railway

1. **Connect to Railway**
- Go to [railway.app](https://railway.app)
- Connect your GitHub repository
- Railway will automatically build and deploy

## 📁 Project Structure

```
ClashArena/
├── client/
│   └── src/
│       ├── components/     # UI components
│       │   ├── ui/        # Radix UI components
│       │   ├── Navbar.tsx
│       │   ├── UnitCard.tsx
│       │   ├── SpinWheel.tsx
│       │   ├── GameModeCard.tsx
│       │   └── ChallengeCard.tsx
│       ├── pages/         # Page components
│       │   ├── home.tsx
│       │   ├── randomizer.tsx
│       │   └── challenges.tsx
│       ├── hooks/         # Custom hooks
│       ├── lib/           # Utilities
│       ├── data/          # Static data
│       └── main.tsx       # Entry point
├── shared/                # Shared types and schemas
├── dist/                  # Build output
├── package.json
├── vite.config.ts
└── README.md
```

## 🎮 How to Use

### Randomizer
1. Navigate to the **Randomizer** page
2. Select your preferred game mode (Chaos, Themed, Hardcore, etc.)
3. Configure the number of picks and bans
4. Click the spin wheel to generate your battle setup
5. Review your picks and bans

### Challenges
1. Go to the **Challenges** page
2. Browse available community challenges
3. Accept challenges to track your progress
4. Submit your own challenges for the community

## 🎨 Customization

### Adding New Units
Edit `client/src/pages/randomizer.tsx` and add new units to the `mockUnits` array:

```typescript
{ id: "96", name: "New Unit", type: "troop", category: "melee", rarity: "common" }
```

### Styling
The app uses a custom gaming theme. Modify `tailwind.config.ts` to change colors and styling.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- UI Components from [Radix UI](https://www.radix-ui.com/)
- Animations with [Framer Motion](https://www.framer.com/motion/)

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Made with ❤️ for the Clash of Clans community** 