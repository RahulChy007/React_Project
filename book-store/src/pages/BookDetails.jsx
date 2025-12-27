import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBookById } from "../services/bookService";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
// import { useWishlist } from "../context/WishlistContext";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  //   const { toggleWishlist, isInWishlist } = useWishlist();
  //   const liked = isInWishlist(book.id);

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      const data = await getBookById(id);
      setBook(data);
      setLoading(false);
    };
    fetchBook();
  }, [id]);

  if (loading) {
    return <div className="p-10 text-xl">Loading book details...</div>;
  }

  if (!book) {
    return <div className="p-10 text-red-600">Book not found</div>;
  }

  const info = book.volumeInfo;

  const handleAddToCart = () => {
    addToCart({
      id: book.id,
      title: info.title,
      author: info.authors?.[0] || "Unknown",
      image: info.imageLinks?.thumbnail,
    });

    showToast(`${info.title} added to cart`);
  };

  return (
    <div className="min-h-screen bg-neutral-100 px-6 py-10">
      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-neutral-700 hover:underline"
      >
        ← Back to Books
      </button>

      {/* 📘 Card Container */}
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <div className="flex flex-col md:flex-row gap-10">
          {/* 📕 Book Image */}
          <img
            src={
              info.imageLinks?.thumbnail ||
              "https://via.placeholder.com/200x300?text=No+Image"
            }
            alt={info.title}
            className="w-64 h-96 object-cover rounded-xl shadow-md"
          />

          {/* 📄 Book Info */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-3">{info.title}</h1>

            <p className="text-lg text-neutral-600 mb-1">
              {info.authors?.join(", ") || "Unknown Author"}
            </p>

            <p className="text-sm text-neutral-500 mb-6">
              {info.publisher} • {info.publishedDate}
            </p>

            {info.categories && (
              <div className="flex flex-wrap gap-2 mb-6">
                {info.categories.map((cat, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs bg-indigo-100 text-indigo-700 rounded-full"
                  >
                    #{cat}
                  </span>
                ))}
              </div>
            )}

            {/* 📝 Description */}
            <p className="text-neutral-800 leading-relaxed">
              {(expanded
                ? info.description
                : info.description.slice(0, 350)
              )?.replace(/<[^>]+>/g, "")}
            </p>

            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-2 text-sm text-blue-600 hover:underline"
            >
              {expanded ? "Show less" : "Read more"}
            </button>

            <div className="flex flex-wrap gap-6 text-sm text-neutral-700 mb-6">
              <span>📄 {info.pageCount} pages</span>
              <span>🌐 Language: {info.language.toUpperCase()}</span>
              <span>📘 Format: {info.printType}</span>
            </div>

            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <span className="font-bold">Availability in: </span>
              {book.accessInfo?.epub?.isAvailable && <span>📘 EPUB</span>}
              {book.accessInfo?.pdf?.isAvailable && <span>📄 PDF</span>}
              {info.previewLink && (
                <a
                  href={info.previewLink}
                  target="_blank"
                  className="text-blue-600 hover:underline"
                >
                  👀 Preview
                </a>
              )}
            </div>

            {book.saleInfo?.listPrice && (
              <div className="mt-6 flex items-center gap-6">
                <span className="text-2xl font-bold text-green-600">
                  ₹{book.saleInfo.listPrice.amount}
                </span>

                <a
                  href={book.saleInfo.buyLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700"
                >
                  Buy on Google Books
                </a>
              </div>
            )}

            {/* 🛒 Actions */}
            <div className="flex gap-4 my-5">
              <button
                onClick={handleAddToCart}
                className="
                  px-6 py-3
                  bg-neutral-900
                  text-white
                  rounded-xl
                  hover:bg-neutral-800
                  active:scale-95
                  transition
                "
              >
                Add to Cart
              </button>

              <button
                onClick={() => navigate("/cart")}
                className="
                  px-6 py-3
                  border
                  border-neutral-300
                  rounded-xl
                  hover:bg-neutral-100
                  transition
                "
              >
                Go to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
