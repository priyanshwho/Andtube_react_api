# Andtube

A modern, premium‑styled video browsing web app built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React Icons**. It fetches public YouTube‑style video data from the FreeAPI endpoint and presents it in a cinematic, glossy UI with rich interactions.

---

## ✨ What It Does
- Dynamically retrieves video information (thumbnail, title, channel, views, upload date, duration) from `https://api.freeapi.app/api/v1/public/youtube/videos`.
- Displays videos in a YouTube‑inspired grid with elegant glass‑morphism cards, smooth hover animations, and shimmering loaders.
- Provides:
  - **Search** by title.
  - **Category/Filter tabs**.
  - **Infinite scroll** (loads more videos as you scroll).
  - **Loading skeleton UI** while fetching data.
  - **Error handling** with friendly fallback UI.
  - **Dark/Light mode toggle**.
  - Interactive actions: hover preview, **Watch Later**, **Like/Favorite**, and a **Video detail modal**.
  - Responsive navigation bar with animated transitions.

---

## 🛠️ Tech Stack
| Layer | Technology |
|-------|--------------|
| Build & Bundler | **Vite** (fast dev server, production build) |
| UI Library | **React 19** (hooks, functional components) |
| Styling | **Tailwind CSS** (utility‑first, custom theme) |
| Animations | **Framer Motion** (hover, entry, modal transitions) |
| Icons | **Lucide React** |
| Data fetching | **Axios** |
| State / Data logic | Custom hooks (`useVideos`) + utility helpers |
| Language | **TypeScript** |
| Lint / Format | ESLint, Prettier |

---

## 📂 Project Structure
```
src/
├─ components/          # Reusable UI pieces
│   ├─ Navbar.tsx
│   ├─ CategoryTabs.tsx
│   ├─ VideoCard.tsx
│   ├─ SkeletonLoader.tsx
│   ├─ VideoModal.tsx
│   └─ ...
├─ hooks/               # Data fetching & UI logic
│   └─ useVideos.ts
├─ utils/               # API wrapper & formatting helpers
│   ├─ api.ts
│   └─ format.ts
├─ pages/               # Page‑level components
│   └─ Home.tsx
├─ types/               # TypeScript interfaces
│   └─ index.ts
├─ App.tsx
├─ main.tsx
└─ index.css           # Tailwind + custom theme utilities
```

---

## 🔧 How It Works
1. **API Wrapper (`utils/api.ts`)**
   - `fetchVideos()` calls the FreeAPI endpoint with Axios and returns an array of `Video` objects.
   - Helper functions `searchVideos`, `formatViews`, and `formatDate` transform raw data for UI.
2. **Custom Hook (`hooks/useVideos.ts`)**
   - Manages loading, error, and video list state.
   - Exposes `videos`, `filteredVideos`, `search(query)`, `loadMore()` (for infinite scroll), and UI flags.
3. **Components**
   - `VideoCard` renders a glossy glass card with thumbnail, title, channel, view count, and duration badge. Hover triggers a subtle zoom animation via Framer Motion.
   - `VideoModal` displays a larger preview with actions (watch later, like, share). It uses `AnimatePresence` for smooth entry/exit.
   - `CategoryTabs` lets users filter by predefined categories (e.g., Trending, Music, Gaming). Selecting a tab updates the hook’s filter state.
   - `SkeletonLoader` shows shimmering placeholders while the initial request resolves.
   - `Navbar` contains the brand, a dark/light mode toggle, and a search input that debounces user typing and forwards the query to the hook.
4. **Infinite Scrolling**
   - The `Home` page attaches a scroll listener. When the user nears the bottom, `loadMore()` fetches the next slice of videos (the API returns a full list, so the hook paginates locally). New items are appended and animated into view.
5. **Theme & Responsiveness**
   - Tailwind is extended with custom colors (Velvet Red, Glossy Rose, etc.) and a `glass` utility for frosted‑glass panels.
   - Dark mode is toggled via a CSS class on `<html>`; all components react automatically thanks to Tailwind’s `dark:` variants.
   - The layout uses a responsive grid (`grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4`) so the UI looks great on mobile, tablet, and desktop.

---

## 🚀 Getting Started
```bash
# Clone the repo (if you haven't already)
git clone <repo‑url>
cd FreeAPI-yt

# Install dependencies
npm install

# Run the development server
npm run dev
```
Open `http://localhost:5173` in your browser. The app will fetch live video data and render the premium UI.

---

## 📦 Build for Production
```bash
npm run build   # Generates a minified production bundle in /dist
```
Deploy the contents of the `dist` folder to any static‑hosting service (Vercel, Netlify, GitHub Pages, etc.).

---

## 🧪 Tested Environments
- macOS (Ventura) – Node 20, npm 10
- Chrome / Safari / Firefox – responsive layout verified

---

## 🎨 Design Inspiration
The visual language draws from high‑fashion editorial layouts:
- **Velvet Red** and **Wine Pink** gradients for accent colors.
- Frosted‑glass panels with subtle blur (`backdrop-filter`).
- Soft shadows and glow effects for depth.
- Elegant typography (Inter/General Sans) with larger headings using a serif fallback.

---

## 🤝 Contributing
Feel free to open issues or submit pull requests. Preferred workflow:
1. Fork the repo.
2. Create a feature branch (`git checkout -b feature/xyz`).
3. Ensure lint passes (`npm run lint`).
4. Submit a PR with a clear description.

---

## 📜 License
This project is open‑source under the MIT License.

---

*Enjoy exploring Andtube – a premium streaming playground built for developers who appreciate beautiful UI and smooth interactions!*
