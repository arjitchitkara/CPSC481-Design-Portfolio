# What Goes Where · City of Calgary

CPSC 481 Group 5 vertical prototype.

- **Front end:** React (Vite) + React Router, in `src/`
- **Back end:** Flask, in `server/`. It handles the Waste Guide AI chat so the AI key stays off the website.
- **Data:** `src/data/items.json` and `src/data/locations.json`. React and Flask both read these files.

## Run the front end

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the link it prints (usually http://localhost:5173).

- Shared components preview: http://localhost:5173/dev/components
- Phone view: in Chrome, press F12, then click the phone icon (Toggle device toolbar) and pick iPhone 12 Pro.

## Run the backend

You need Python 3.10 or newer. Use a second terminal for the chat and photo backend.

```bash
cd server
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

Flask runs on http://127.0.0.1:5001 (not 5000, because macOS uses 5000 for AirPlay). Vite forwards every `/api/...` request to it, so React just calls `/api/chat`.

Check it's running: http://127.0.0.1:5001/api/health

**AI key:** copy `server/.env.example` to `server/.env` and put the key there. `.env` is ignored by git, so **never commit it or paste the key in React code**. Without a key, the chat uses scripted replies built from `items.json`, so the demo still works offline.

## Who owns what

| Owner | Folder | Screens | Routes |
|---|---|---|---|
| Setup + shared parts | `src/components`, `src/styles`, `src/App.jsx` | Header, layout, all shared pieces | all |
| Search | `src/pages/search` | 1 Home, 2 to 5 Results, 17 No Matches | `/`, `/search?q=...` |
| Item pages | `src/pages/item` | 6 to 10 Item details | `/item/:id` |
| Drop-off | `src/pages/dropoff` | 11 Locations, 12 Eco Centre details | `/locations`, `/locations/:id` |
| AI + photo | `src/pages/ai`, `server/` | 13 AI chat, 14 Identify, 15 Likely match, 16 Couldn't identify | `/ai`, `/identify`, `/identify/match/:id`, `/identify/failed` |

Only edit files in your own folder. If you need a change to a shared component, message the setup person instead of editing it yourself, so we don't break each other's pages.

## Rules so we don't clash

1. **Use the shared components** from `src/components` (`PageLayout`, `Button`, `Card`, `HelpPanel`, `ImagePlaceholder`, `Notice`, `CartBadge`, `SearchBar`). Copy examples from `/dev/components`.
2. **Use colour variables**, never typed hex codes: `var(--blue)`, `var(--heading)`, `var(--text-muted)`. They're all in `src/styles/theme.css`.
3. **Get data only through `src/data/index.js`** (`getItem`, `searchItems`, `getAllLocations`, `getLocation`) and the chat through `src/data/api.js` (`sendChatMessage`). Don't import the JSON files or call `fetch` directly in pages.
4. **Every page must work at phone width (390px).** Use `grid-2`, `grid-3` or `with-sidebar`, which stack automatically on phones.
5. **Unfinished parts** use `<UnderDevelopment screen="..." owner="..." />`. The brief allows stubs.

## Chat API

`POST /api/chat`

```json
{ "message": "my pizza box is greasy", "history": [], "itemId": "pizza-box" }
```

Returns:

```json
{ "reply": "Condition changes where this goes...", "itemId": "pizza-box", "source": "scripted" }
```

- `itemId` in the reply is set when the answer is about a known item, so the chat can show a "View disposal instructions" button.
- `source` is `"ai"`, `"scripted"` (no AI used) or `"offline"` (Flask not running, sent by `api.js`).
- An empty or too-long message returns status 400 with `{ "error": "..." }`.

Set `AI_API_KEY` in `server/.env` to a Gemini API key and restart Flask. The default model is `gemini-3.1-flash-lite`. Set `AI_MODEL` if you need another Gemini model that supports images and structured output.

Open `/ai?item=pizza-box` for a chat with item context, or `/identify` to upload a photo. The photo endpoint accepts a multipart `photo` field with one JPEG, PNG or WebP image up to 8 MB. Flask prepares the image and sends it to Google Gemini. A recognized catalog item goes to its confirmation page. An uncertain result offers retry, search, and chat. Photo identification requires a working API key.

## Git workflow

```bash
git checkout main
git pull
git checkout -b search-results     # one branch per feature, named after it
# ...work, then:
git add .
git commit -m "Add search result cards"
git push -u origin search-results
```

Then open a Pull Request on GitHub into `main`. The setup person reviews and merges. Pull `main` again before starting your next feature.

## Data format

Items live in `src/data/items.json`. Field meanings are listed at the top of `src/data/index.js`. To add an item, copy an existing one and change the values. The `id` becomes the URL (`/item/your-id`). Flask picks up new items automatically after a restart.

Search also uses saved City of Calgary A–Z item names (`src/data/city-index.json`) and short disposal guidance (`src/data/city-guidance.json`). These files let results and item instructions work inside the prototype without requesting Calgary.ca for every search. To refresh the guidance, install `beautifulsoup4` and run `python src/data/sync_city_guidance.py`. Review the generated actions against the City pages before presenting; each item page links to its current source. Special-item drop-off locations are handled separately by the drop-off flow.

Locations live in `src/data/locations.json`. `mapPosition` is where the pin sits on the placeholder map, as a percentage from the left (`x`) and top (`y`).

## Passing information between pages

Use the URL so pages work on refresh and in the demo video:

- Search term: `/search?q=coffee%20cup`
- Item to drop off: `/locations?item=dresser`
- Item to ask AI about: `/ai?item=pizza-box`

Read it with `useSearchParams()` or `useParams()` from `react-router-dom`.

## Citations for the report

The course requires citing AI and external libraries. Libraries used: React, React Router, Vite, Flask, python-dotenv. Add anything else you install (for example Leaflet for the map, or your AI provider's package) to this list. AI assistance was used for programming and must also be cited.
