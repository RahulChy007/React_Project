import { useEffect } from "react";
import { useBooks } from "../context/BookContext";
import BookList from "../components/books/BookList";
import BookSearch from "../components/books/BookSearch";

const Books = () => {
  const { books, loading, error, fetchBooks } = useBooks();

  useEffect(() => {
    fetchBooks("react");
  }, []);

  if (loading) {
    return <div className="p-10 text-xl">Loading books...</div>;
  }

  if (error) {
    return <div className="p-10 text-red-600">{error}</div>;
  }

  return (
    <div className="px-8 py-6 min-h-screen bg-neutral-200">
      <h1 className="text-4xl font-bold mb-6">Books 📚</h1>

      {/* 🔍 SEARCH BAR */}
      <BookSearch />

      {/* 📚 BOOK GRID */}
      <BookList books={books} />
    </div>
  );
};

export default Books;
