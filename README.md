# Jorhat Stallions — Official Franchise Website

A premium, single-page-app style website for the Jorhat Stallions, an Assam Cricket Association affiliated franchise competing in the Assam Premier League (APL) Season 1.

## Tech Stack

- **React 18** (JSX)
- **Vite** — build tool / dev server
- **React Router DOM v6** — client-side routing
- **Redux Toolkit + React-Redux** — global state (team, players, matches, news)
- **Tailwind CSS** — utility-first styling
- **Google Fonts** — Bebas Neue (display), Manrope (body), Space Mono (data/mono)

## Folder Structure

```
jorhat-stallions/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx              # App entry point (Provider + BrowserRouter)
    ├── App.jsx                # Shell: Navbar + Routes + Footer
    ├── index.css              # Tailwind directives + shared utility classes
    ├── app/
    │   └── store.js           # Redux store configuration
    ├── features/
    │   ├── team/teamSlice.js
    │   ├── players/playersSlice.js
    │   ├── matches/matchesSlice.js
    │   └── news/newsSlice.js
    ├── components/
    │   ├── layout/            # Navbar, Footer
    │   ├── common/             # SectionHeading, PlayerCard, MatchCard
    │   └── home/                # Hero, Stats, Sponsors
    ├── pages/                  # Home, About, Squad, PlayerDetail, Schedule, News, Gallery, Contact, NotFound
    └── router/
        └── AppRouter.jsx       # All <Route> definitions
```

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Design Notes

- **Theme**: Stallion Green as the primary palette, with a Gamosa Red accent (referencing the traditional Assamese woven cloth) and Trophy Gold for premium/stat highlights.
- **Typography**: Bebas Neue for bold sports-style headings, Manrope for readable body copy, Space Mono for stats, scoreboards and countdowns.
- **Data**: All team, squad, fixture and news data lives in Redux slices under `src/features/`. Update those files to change site content — no component code needs to change.
- **Images**: Gallery uses placeholder images from picsum.photos. Swap the URLs in `src/pages/Gallery.jsx` for real franchise photography.

## Customizing Content

- Team info (name, coach, captain, about text): `src/features/team/teamSlice.js`
- Squad list: `src/features/players/playersSlice.js`
- Fixtures & results: `src/features/matches/matchesSlice.js`
- News articles: `src/features/news/newsSlice.js`
