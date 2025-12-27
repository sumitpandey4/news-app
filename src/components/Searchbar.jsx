import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNews, setQuery } from "../slice/newsslice";

export default function Searchbar() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);
  const dispatch = useDispatch();

  // The selector uses optional chaining (?.) and a fallback ("") 
  // to prevent the "Cannot read properties of undefined" error.
  const query = useSelector((state) => state.news?.query || state.News?.query || "");

  // Auto-focus the input when the bar slides open
  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  const handleSearch = () => {
    // If the bar is closed, just open it
    if (!open) {
      setOpen(true);
      return;
    }

    // If the bar is open, get the value and dispatch
    const searchTerm = inputRef.current?.value;

    if (searchTerm && searchTerm.trim() !== "") {
      // 1. Update the query state in Redux
      dispatch(setQuery(searchTerm));
      // 2. Trigger the API call with the new term
      dispatch(fetchNews({ query: searchTerm }));
    } else {
      // If user clicks search with empty text, close the bar
      setOpen(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="relative flex items-center">
      {/* Search Input */}
      <input
        ref={inputRef}
        type="text"
        onKeyDown={handleKeyDown}
        placeholder="Search for City or country ..."
        className={`transition-all duration-300 ease-in-out
          ${open ? "w-64 opacity-100 px-4" : "w-0 opacity-0 px-0"}
          h-10 rounded-full border border-base-300 bg-base-100
          focus:outline-none text-sm`}
      />

      {/* Search Button */}
      <button
        onClick={handleSearch}
        className="btn btn-ghost btn-circle absolute right-0 bg-base-100 hover:bg-base-200"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </button>
    </div>
  );
}