/*
  Item and location data. Every page reads data through these functions,
  so if we ever move the data into Flask only this file changes.

  Item fields (items.json):
    id               used in the URL: /item/cardboard-box
    name             "Cardboard box"
    letter           letter shown in the round badge on search results
    description      grey line under the title
    summary          grey line on search results ("Paper and cardboard · Blue cart recycling")
    cart             "blue" | "green" | "black" | "dropoff" | "mixed"
    carts            for "mixed" items, the carts its parts go in, e.g. ["blue", "black"]
    synonyms         other words people might type
    preparation      Preparation card text
    whereItGoes      Where it goes card text
    prepImageLabel   label for the Preparation image placeholder
    whereImageLabel  label for the Where it goes image placeholder
    needsDropOff     true shows the "Find drop-off location" button
    warning          optional { type: "warning" | "danger", text }
*/
import items from "./items.json";
import cityIndex from "./city-index.json";
import cityGuidance from "./city-guidance.json";
import cityPhotos from "./city-photos.json";
import locations from "./locations.json";

export function getAllItems() {
  return items;
}

export function getItem(id) {
  return items.find((item) => item.id === id) || null;
}

const STOP_WORDS = new Set([
  "a", "an", "and", "away", "can", "do", "does", "for", "get", "go",
  "goes", "how", "i", "in", "is", "it", "my", "of", "put", "recycle",
  "recycling", "rid", "the", "this", "throw", "to", "what", "where",
  "with", "dispose", "disposal",
]);

function normalize(value) {
  return String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function stem(word) {
  if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length > 4 && word.endsWith("es")) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s")) return word.slice(0, -1);
  return word;
}

function tokens(value) {
  return normalize(value).split(" ").filter(Boolean).map(stem);
}

// Stop as soon as the words are more than maxDistance apart.
function editDistance(left, right, maxDistance) {
  if (Math.abs(left.length - right.length) > maxDistance) return maxDistance + 1;
  let previous = Array.from({ length: right.length + 1 }, (_, i) => i);
  for (let i = 1; i <= left.length; i += 1) {
    const current = [i];
    for (let j = 1; j <= right.length; j += 1) {
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1)
      );
    }
    if (Math.min(...current) > maxDistance) return maxDistance + 1;
    previous = current;
  }
  return previous[right.length];
}

const localNames = new Set(items.map((item) => normalize(item.name)));
const cityItems = cityIndex.entries
  .filter((entry) => !localNames.has(normalize(entry.name)))
  .map((entry, index) => ({
    cityId: String(index),
    name: entry.name,
    cityUrl: entry.url,
    letter: entry.name.charAt(0).toUpperCase(),
    description: "City of Calgary A–Z item listing",
    summary: cityGuidance.pages[entry.url]?.summary || "Disposal action needs review",
    synonyms: [],
  }));

const cityItemsById = new Map(cityItems.map((item) => [item.cityId, item]));

export function getCityItem(id) {
  return cityItemsById.get(id) || null;
}

export function getCityGuidance(url) {
  return cityGuidance.pages[url] || null;
}

export function getCityGuidanceDate() {
  return cityGuidance.fetchedAt;
}

export function getCityPhoto(item) {
  const photoIndex = cityPhotos.items[item.name];
  return photoIndex === undefined ? null : cityPhotos.photos[photoIndex];
}

const searchIndex = [...items, ...cityItems].map((item) => ({
  item,
  phrases: [item.name, ...(item.synonyms || [])].map(normalize),
  words: [
    ...tokens(item.name).map((word) => ({ word, weight: 16 })),
    ...(item.synonyms || []).flatMap((synonym) =>
      tokens(synonym).map((word) => ({ word, weight: 12 }))
    ),
    ...tokens(item.description || "").map((word) => ({ word, weight: 5 })),
  ],
}));

const directoryItems = [...items, ...cityItems].sort((a, b) =>
  a.name.localeCompare(b.name, undefined, { sensitivity: "base", numeric: true })
);

/** Every locally known item, including the saved City of Calgary A–Z listing. */
export function getDirectoryItems() {
  return directoryItems;
}

/** Short, ranked choices for the search box. Free-text search remains available. */
export function suggestItems(query, limit = 6) {
  const phrase = normalize(query);
  if (phrase.length < 2) return [];

  const directMatches = searchIndex
    .map(({ item, phrases }) => {
      const name = normalize(item.name);
      let score = 0;
      if (name === phrase) score = 120;
      else if (phrases.includes(phrase)) score = 110;
      else if (name.startsWith(phrase)) score = 90;
      else if (phrases.some((candidate) => candidate.startsWith(phrase))) score = 80;
      else if (phrases.some((candidate) => candidate.split(" ").some((word) => word.startsWith(phrase)))) score = 60;
      if (!score) return null;
      return { item, score: score + (item.cityUrl ? 0 : 10) };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
    .map(({ item }) => item);

  const suggestions = directMatches.slice(0, limit);
  if (suggestions.length < limit && phrase.length >= 4) {
    for (const item of searchItems(query)) {
      if (!suggestions.includes(item)) suggestions.push(item);
      if (suggestions.length === limit) break;
    }
  }
  return suggestions;
}

/** Search the prototype items and a locally saved copy of Calgary's A–Z names. */
export function searchItems(query) {
  const phrase = normalize(query);
  const rawWords = tokens(query);
  const queryWords = [...new Set(rawWords.filter((word) =>
    !STOP_WORDS.has(word) || (word === "can" && rawWords.length <= 2)
  ))];
  if (!queryWords.length) return [];

  return searchIndex
    .map(({ item, phrases, words }) => {
      let score = 0;
      for (const queryWord of queryWords) {
        let best = 0;
        for (const { word, weight } of words) {
          if (word === queryWord) best = Math.max(best, weight);
          else if (queryWord.length >= 4 && word.startsWith(queryWord)) {
            best = Math.max(best, weight - 4);
          } else if (queryWord.length >= 4 && word.length >= 4) {
            const allowedDistance = queryWord.length >= 8 ? 2 : 1;
            const distance = editDistance(queryWord, word, allowedDistance);
            if (distance <= allowedDistance) best = Math.max(best, weight - 8 - distance);
          }
        }
        if (!best) return null;
        score += best;
      }

      if (normalize(item.name) === phrase) score += 100;
      else if (phrases.includes(phrase)) score += 80;
      else if (phrases.some((candidate) => candidate.startsWith(phrase))) score += 40;
      if (!item.cityUrl) score += 60; // Keep the detailed prototype page prominent.
      return { item, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
    .map(({ item }) => item);
}

export function getAllLocations() {
  return [...locations].sort((a, b) => a.distanceKm - b.distanceKm);
}

export function getLocation(id) {
  return locations.find((loc) => loc.id === id) || null;
}
