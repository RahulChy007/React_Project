import { createContext, useContext, useState } from "react";
import { searchBooks } from "../services/bookService";

const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchBooks = async (query) => {
    setLoading(true);
    setError(null);

    try {
      const results = await searchBooks(query);
      setBooks(results);
    } catch (err) {
      setError("Unable to fetch books");
    } finally {
      setLoading(false);
    }
  };

  return (
    <BookContext.Provider
      value={{ books, loading, error, fetchBooks }}
    >
      {children}
    </BookContext.Provider>
  );
};

// custom hook (best practice)
export const useBooks = () => useContext(BookContext);
