import { useNavigate } from "react-router-dom";
import SpotlightCard from "../common/SpotlightCard";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { useWishlist } from "../../context/WishlistContext";

const BookCard = ({ book }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const info = book.volumeInfo;
  const { toggleWishlist, isInWishlist } = useWishlist();
  const liked = isInWishlist(book.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    e.preventDefault();

    addToCart({
      id: book.id,
      title: info.title,
      author: info.authors?.[0] || "Unknown",
      image: info.imageLinks?.thumbnail,
    });

    showToast(`${info.title} added to cart`);
  };

  return (
    <div
      onClick={() => navigate(`/books/${book.id}`)}
      className="cursor-pointer"
    >
      <SpotlightCard className="flex flex-col gap-3 text-white relative">
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist({
              id: book.id,
              title: info.title,
              author: info.authors?.[0] || "Unknown",
              image: info.imageLinks?.thumbnail,
            });
          }}
          className="
    absolute top-3 right-3
    text-2xl
    transition
    hover:scale-110
    z-20
  "
        >
          {liked ? "❤️" : "🤍"}
        </button>

        <img
          src={
            info.imageLinks?.thumbnail || "https://via.placeholder.com/150x220"
          }
          alt={info.title}
          className="w-full h-56 object-cover rounded-xl"
        />

        <h3 className="text-lg font-semibold line-clamp-2">{info.title}</h3>

        {/* 🛒 ADD TO CART BUTTON */}
        <button
          onClick={handleAddToCart}
          className="
            mt-2
            px-4
            py-2
            bg-white
            text-black
            rounded-lg
            font-medium
            transition
            transform
            hover:scale-105
            hover:bg-gray-200
            active:scale-95
            z-10
            relative
          "
        >
          Add to Cart
        </button>
      </SpotlightCard>
    </div>
  );
};

export default BookCard;
