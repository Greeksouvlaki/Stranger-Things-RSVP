# Stranger Things Season 5 Finale RSVP

An immersive, cinematic React application for a "Stranger Things Season 5 Finale Invitation" website featuring glowing neon elements, scanline textures, and fluid animations.

## 🎬 Features

- **Cinematic Loading Screen** - Flickering lights and dramatic entrance
- **Custom Cursor** - Glowing red retro-digital arrow with particle trail
- **CRT Effects** - Scanlines, film grain, and VHS aesthetic overlays
- **Animated Countdown Timer** - Retro digital display counting to the event
- **Interactive Map** - Starcourt Mall with pulsing location pins
- **Hawkins Lab RSVP Form** - Paper document styled form with QR code generation
- **Polaroid Gallery** - Hovering photo effects with 80s aesthetics
- **Responsive Design** - Fully responsive across all devices

## 🛠 Tech Stack

- **React 18** - Modern functional components with Hooks
- **Tailwind CSS** - Utility-first styling with custom theme
- **Framer Motion** - Advanced animations and micro-interactions
- **React Player** - YouTube/Vimeo video embedding
- **QRCode.react** - Dynamic QR code generation

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
cd "Stranger Things RSVP"
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

\`\`\`
src/
├── components/
│   ├── BackgroundEffects.jsx    # Scanlines, noise, tendrils
│   ├── CountdownTimer.jsx       # Animated digital countdown
│   ├── CustomCursor.jsx         # Custom cursor with trail
│   ├── Footer.jsx               # Footer with Demogorgon
│   ├── GallerySection.jsx       # Polaroid photo gallery
│   ├── Header.jsx               # Navigation header
│   ├── HeroSection.jsx          # Main hero with logo & CTA
│   ├── LocationSection.jsx      # Map and event details
│   ├── RSVPSection.jsx          # Hawkins Lab document form
│   ├── StrangerThingsLogo.jsx   # Animated logo component
│   ├── VideoPlayer.jsx          # Trailer video embed
│   └── index.js                 # Component exports
├── App.jsx                      # Main application
├── main.jsx                     # Entry point
└── index.css                    # Global styles & effects
\`\`\`

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to modify the color palette:
- `stranger-red` - Primary red (#E50914)
- `stranger-crimson` - Dark red (#8B0000)
- `stranger-glow` - Neon red (#FF1744)
- `hawkins-paper` - Document background (#D4C5A9)

### Fonts

**ITC Benguiat** (Official Stranger Things Font):
1. Obtain the ITC Benguiat font files from:
   - Adobe Fonts (Creative Cloud subscription)
   - MyFonts.com
   - Fonts.com
2. Place font files in `/public/fonts/`:
   - `ITCBenguiat-Bold.woff2` (required)
   - `ITCBenguiat-Bold.woff` (fallback)
   - `ITCBenguiat-Bold.ttf` (fallback)

Other fonts (via Google Fonts):
- **Orbitron** - Retro-futuristic UI elements
- **Rajdhani** - Body text

### Assets

**Logo Image:**
Place your Stranger Things 5 logo in `/public/images/`:
- `stranger-things-5-logo.png` (recommended: transparent PNG, ~1200px wide)

**Gallery Photos:**
Replace placeholder images in `/src/assets/images/`

**Video:**
Update the trailer video URL in `VideoPlayer.jsx`

## 🏗 Build

Create a production build:

\`\`\`bash
npm run build
\`\`\`

Preview the build:

\`\`\`bash
npm run preview
\`\`\`

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🎭 Animation Features

- Page load transitions
- Scroll-triggered reveals
- Hover micro-interactions
- Countdown number flipping
- Floating particles/spores
- Flickering text effects
- Pulsing neon glows

## ⚡ Performance

- Lazy loading for off-screen components
- Optimized SVG animations
- CSS-based effects where possible
- Minimal re-renders with React.memo

## 📄 License

This project is for educational/fan purposes only. Stranger Things is a trademark of Netflix.

---

*"Friends don't lie."* - Eleven

© 1987 Hawkins National Laboratory / Netflix

