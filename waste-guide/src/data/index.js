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
import locations from "./locations.json";

export function getAllItems() {
  return items;
}

export function getItem(id) {
  return items.find((item) => item.id === id) || null;
}

/**
 * Basic search on name + synonyms. The Search person can improve this
 * (typo tolerance, ranking, etc.) without touching any page.
 */
export function searchItems(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return [];
  return items.filter(
    (item) =>
      item.name.toLowerCase().includes(q) ||
      q.includes(item.name.toLowerCase()) ||
      item.synonyms.some((s) => s.includes(q) || q.includes(s))
  );
}

export function getAllLocations() {
  return [...locations].sort((a, b) => a.distanceKm - b.distanceKm);
}

export function getLocation(id) {
  return locations.find((loc) => loc.id === id) || null;
}
