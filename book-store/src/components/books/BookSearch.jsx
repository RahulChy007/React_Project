import { useState } from "react";
import { useBooks } from "../../context/BookContext";
import { FiSearch } from "react-icons/fi";

const BookSearch = () => {
  const [query, setQuery] = useState("");
  const { fetchBooks } = useBooks();

  const handleSearch = () => {
    if (!query.trim()) return;
    fetchBooks(query);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="mb-8 flex items-center gap-3">
      <input
        type="text"
        placeholder="Search books by title, author, keyword..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        className="
          w-full
          md:w-1/2
          px-5
          py-3
          rounded-xl
          border
          border-neutral-300
          focus:outline-none
          focus:ring-2
          focus:ring-neutral-800
        "
      />

      {/* 🔍 Search Button */}
      <button
        onClick={handleSearch}
        className="
          p-3
          rounded-xl
          bg-neutral-900
          text-white
          hover:bg-neutral-800
          transition
        "
        title="Search"
      >
        <FiSearch size={20} />
      </button>
    </div>
  );
};

export default BookSearch;
