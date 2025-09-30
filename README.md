# OMDB React Movie App — Modern Upgrade

This is an upgraded, modern UI version of the OMDB React Movie App. Improvements include:

- Dark / Light theme with toggle and persisted preference
- Modern card UI with hover overlays and gradients
- Skeleton loaders and framer-motion animations for smoother UX
- Lazy image loading and optimized rendering
- Sticky navbar with favorites count and theme switch
- Responsive layout and improved accessibility

## Setup
1. Extract the project folder.
2. Run `npm install`.
3. Create `.env` at the project root with `VITE_OMDB_API_KEY=your_api_key_here`
4. Run dev server: `npm run dev`
5. Open the local URL (usually http://localhost:5173)

## Notes
- Uses OMDB API for search and movie details.
- Favorites persist in localStorage (`omdb_favs`).
- Theme preference stored in `theme_pref` localStorage key.
