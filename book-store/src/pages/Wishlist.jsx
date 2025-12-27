import { useWishlist } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";

const Wishlist = () => {
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return (
      <div className="p-10 text-xl">
        Your wishlist is empty ❤️
      </div>
    );
  }

  return (
    <div className="p-10 min-h-screen bg-neutral-100">
      <h1 className="text-3xl font-bold mb-8">Your Wishlist ❤️</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {wishlist.map((book) => (
          <div
            key={book.id}
            onClick={() => navigate(`/books/${book.id}`)}
            className="bg-white rounded-xl shadow hover:shadow-lg cursor-pointer p-4"
          >
            <img
              src={book.image}
              alt={book.title}
              className="w-full h-56 object-cover rounded-lg mb-4"
            />

            <h3 className="font-semibold line-clamp-2">
              {book.title}
            </h3>

            <p className="text-sm text-neutral-500">
              {book.author}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
