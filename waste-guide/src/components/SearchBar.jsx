import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./Button.jsx";

/**
 * Search box + Search button. Sends the user to /search?q=...
 * The Search person owns what happens on the results page.
 *
 * Props:
 *   initialValue  text already in the box (e.g. on the results page)
 *   placeholder   default: Try "used motor oil"
 */
export default function SearchBar({ initialValue = "", placeholder = "Try “used motor oil”" }) {
  const [value, setValue] = useState(initialValue);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const q = value.trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <label htmlFor="search-input" className="sr-only">
        Search for an item
      </label>
      <input
        id="search-input"
        className="search-bar__input"
        type="search"
        value={value}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
        autoComplete="off"
      />
      <Button type="submit">Search</Button>
    </form>
  );
}
