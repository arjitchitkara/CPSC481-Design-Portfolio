import { useId, useState } from "react";
import { useNavigate } from "react-router-dom";
import { suggestItems } from "../data";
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
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputId = useId();
  const listId = `${inputId}-suggestions`;
  const navigate = useNavigate();
  const suggestions = suggestItems(value);
  const showSuggestions = open && suggestions.length > 0;

  function selectSuggestion(item) {
    setValue(item.name);
    setOpen(false);
    setActiveIndex(-1);
    navigate(`/search?q=${encodeURIComponent(item.name)}`);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const q = value.trim();
    if (!q) return;
    setOpen(false);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  }

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    } else if (e.key === "ArrowDown" && suggestions.length) {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((index) => (index + 1) % suggestions.length);
    } else if (e.key === "ArrowUp" && suggestions.length) {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((index) => index <= 0 ? suggestions.length - 1 : index - 1);
    } else if (e.key === "Enter" && showSuggestions && activeIndex >= 0) {
      e.preventDefault();
      selectSuggestion(suggestions[activeIndex]);
    }
  }

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <label htmlFor={inputId} className="sr-only">
        Search for an item
      </label>
      <div className="search-bar__field" onBlur={(e) => {
        // Let a click on Search or another link finish before hiding the list.
        if (!e.currentTarget.contains(e.relatedTarget)) window.setTimeout(() => setOpen(false), 0);
      }}>
        <input
          id={inputId}
          className="search-bar__input"
          type="search"
          role="combobox"
          value={value}
          placeholder={placeholder}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          aria-autocomplete="list"
          aria-expanded={showSuggestions}
          aria-controls={listId}
          aria-activedescendant={showSuggestions && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        />
        {showSuggestions && (
          <ul id={listId} className="search-suggestions" role="listbox" aria-label="Suggested items">
            {suggestions.map((item, index) => (
              <li
                id={`${listId}-${index}`}
                key={item.id || `${item.cityUrl}-${item.name}`}
                className={`search-suggestions__item${activeIndex === index ? " search-suggestions__item--active" : ""}`}
                role="option"
                aria-selected={activeIndex === index}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => selectSuggestion(item)}
              >
                <span>{item.name}</span>
                {item.cityUrl && <span className="search-suggestions__source">Calgary A–Z</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
      <Button type="submit">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.25 15.25 4.5 4.5" />
        </svg>
        Search
      </Button>
    </form>
  );
}
