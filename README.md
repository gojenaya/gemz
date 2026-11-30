# gemz

A personal diary of the places you actually loved: eats, coffee and experiences.
No star ratings, no forced reviews. See the gems your friends loved on a map,
check what they ordered, and save one to your own lists.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build
npm run preview   # serve the build on http://localhost:4173
```

On a desktop browser the app renders inside a 390 × 844 phone frame; on phone
widths it goes full screen.

## Screens

Each screen can be opened directly with a URL hash:

| Hash | Screen |
|---|---|
| `#map` | Map with friends' gems, filters and the nearby cards |
| `#detail` | Gem detail (the featured gem, unless one was tapped on the map) |
| `#save` | Save a gem: want to go / been, note, lists |
| `#mygems` | My gems, with a toast after saving |

Flow: Map → tap a gem card (or tap a pin to select it, then tap it again) → Detail → save gem → Save →
save gem → My gems. Close on Save returns to Detail; back on Detail and on My
gems returns to the Map.

## Structure

- `src/styles/tokens.css` — the "gemz tokens" variables and text styles as CSS custom properties
- `mock-api/` — a small Vite plugin serving an in-memory mock backend under `/api`
  (`/me`, `/friends`, `/gems`, `/gems/:id`, `/lists`, `POST /saves`) with 250–500 ms latency,
  for both `vite` and `vite preview`. Restarting the server resets the store.
- `src/api/` — typed fetch client (`client.ts`) and response types (`types.ts`)
- `src/lib/gems.ts` — session context and display helpers such as `lovedItLabel()`
- `src/components/` — one component per Figma component: StatusBar, Avatar, AvatarStack,
  Button, IconButton, Chip, Switch, Check, SegmentedToggle, TopNav, TopActions, BottomNav,
  Toast, Badge, VibeChip, DishChip, CategoryTile, Pin, GemCard, GemRow, ListCard,
  CreateListCard, NoteCard, SheetHandle (plus MapCanvas for the OpenStreetMap layer)
- `src/screens/` — MapScreen, GemDetailScreen, SaveScreen, MyGemsScreen
- `public/photos`, `public/3d` — place, dish and avatar photos; 3D category images

Map data © OpenStreetMap contributors.
