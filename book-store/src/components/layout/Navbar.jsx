import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { FiSearch, FiHeart, FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { useBooks } from "../../context/BookContext";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { fetchSearchSuggestions } from "../../services/bookService";

const Navbar = () => {
  const navigate = useNavigate();
  const { fetchBooks } = useBooks();
  const { cartItems } = useCart();
  const { wishlist } = useWishlist();

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const close = () => setShowDropdown(false);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, []);

  const handleInputChange = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length < 2) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    const results = await fetchSearchSuggestions(value);
    setSuggestions(results);
    setShowDropdown(true);
  };

  const handleSearch = () => {
    if (!query.trim()) return;
    fetchBooks(query);
    navigate("/books");
    setQuery("");
    setOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-neutral-900 text-white shadow">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* 🔷 Logo */}
        <Link to="/" className="text-2xl font-bold">
          📚 BookStore
        </Link>

        {/* 🔍 Desktop Search */}
        <div className="relative hidden md:flex items-center bg-neutral-800 rounded-xl px-3 py-2 w-80">
          <input
            type="text"
            placeholder="Search books..."
            value={query}
            onChange={handleInputChange}
            onFocus={() => suggestions.length && setShowDropdown(true)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            onClick={(e) => e.stopPropagation()}
            className="bg-transparent outline-none flex-1 text-sm placeholder-neutral-400"
          />

          {showDropdown && suggestions.length > 0 && (
            <div
              className="
                         absolute top-14 w-full
                         bg-white dark:bg-neutral-800
                         text-black dark:text-white
                         rounded-xl
                         shadow-lg
                         overflow-hidden
                         z-50
                         animate-dropdown
                       "
            >
              {suggestions.map((book) => (
                <div
                  key={book.id}
                  onClick={() => {
                    navigate(`/books/${book.id}`);
                    setShowDropdown(false);
                    setQuery("");
                  }}
                  className="
                              px-4 py-3
                              cursor-pointer
                              hover:bg-neutral-100 dark:hover:bg-neutral-700
                              flex items-center gap-3
                            "
                >
                  <img
                    src={
                      book.volumeInfo.imageLinks?.thumbnail ||
                      "https://via.placeholder.com/40x60"
                    }
                    alt={book.volumeInfo.title}
                    className="w-8 h-12 object-cover rounded"
                  />

                  <div className="text-sm">
                    <p className="font-medium line-clamp-1">
                      {book.volumeInfo.title}
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {book.volumeInfo.authors?.[0] || "Unknown Author"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <FiSearch
            onClick={handleSearch}
            className="cursor-pointer text-neutral-400 hover:text-white"
          />
        </div>

        {/* 🔗 Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/books" className="hover:text-neutral-300">
            Books
          </Link>

          <Link to="/wishlist" className="relative">
            <FiHeart size={18} />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 text-xs bg-red-500 rounded-full px-1">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative">
            <FiShoppingCart size={18} />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 text-xs bg-green-500 rounded-full px-1">
                {cartItems.length}
              </span>
            )}
          </Link>
        </div>

        {/* 🍔 Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* 📱 Mobile Menu */}
      {open && (
        <div className="md:hidden bg-neutral-800 px-6 py-4 space-y-4">
          {/* Mobile Search */}
          <div className="flex items-center bg-neutral-700 rounded-lg px-3 py-2">
            <input
              type="text"
              placeholder="Search books..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="bg-transparent outline-none flex-1 text-sm placeholder-neutral-400"
            />
            <FiSearch onClick={handleSearch} className="cursor-pointer" />
          </div>

          <Link to="/books" onClick={() => setOpen(false)} className="block">
            📚 Books
          </Link>

          <Link to="/wishlist" onClick={() => setOpen(false)} className="block">
            ❤️ Wishlist ({wishlist.length})
          </Link>

          <Link to="/cart" onClick={() => setOpen(false)} className="block">
            🛒 Cart ({cartItems.length})
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
