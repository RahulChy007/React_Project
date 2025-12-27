import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-neutral-100">

      {/* ================= HERO SECTION ================= */}
      <section className="bg-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center gap-10">
          
          {/* Left Content */}
          <div className="flex-1">
            <h1 className="text-5xl font-extrabold leading-tight mb-6">
              Discover Your Next <br />
              <span className="text-neutral-700">Favorite Book</span>
            </h1>

            <p className="text-lg text-neutral-600 mb-8">
              Explore thousands of books, read detailed descriptions,
              save your favorites, and build your personal library.
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => navigate("/books")}
                className="
                  px-8 py-3
                  bg-neutral-900
                  text-white
                  rounded-xl
                  hover:bg-neutral-800
                  transition
                "
              >
                Browse Books
              </button>

              <button
                onClick={() => navigate("/cart")}
                className="
                  px-8 py-3
                  border
                  border-neutral-300
                  rounded-xl
                  hover:bg-neutral-100
                  transition
                "
              >
                View Cart
              </button>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="flex-1 flex justify-center">
            <div className="w-72 h-96 bg-neutral-800 rounded-2xl flex items-center justify-center text-neutral-500">
              <img src = "src/assets/images/Cover page Book.png"></img>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Our Book Store?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            <Feature
              title="Huge Collection"
              desc="Access thousands of books from various genres and authors."
              icon="📖"
            />

            <Feature
              title="Smart Search"
              desc="Find books instantly using our fast and intelligent search."
              icon="🔍"
            />

            <Feature
              title="Personal Cart"
              desc="Add books to your cart and manage them easily."
              icon="🛒"
            />
          </div>
        </div>
      </section>

      {/* ================= CATEGORIES SECTION ================= */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            Popular Categories
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Programming",
              "Technology",
              "Science",
              "Fiction",
              "Business",
              "Self-Help",
            ].map((cat) => (
              <span
                key={cat}
                className="
                  px-6 py-2
                  bg-neutral-100
                  rounded-full
                  text-neutral-700
                  hover:bg-neutral-200
                  cursor-pointer
                "
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-6">
            Start Exploring Books Today
          </h2>

          <p className="text-neutral-600 mb-8">
            Build your reading list, discover new authors,
            and enjoy a modern book shopping experience.
          </p>

          <button
            onClick={() => navigate("/books")}
            className="
              px-10 py-4
              bg-neutral-900
              text-white
              rounded-xl
              hover:bg-neutral-800
              transition
            "
          >
            Explore Books
          </button>
        </div>
      </section>
    </div>
  );
};

/* ================= FEATURE CARD ================= */
const Feature = ({ title, desc, icon }) => (
  <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition">
    <div className="text-4xl mb-4">{icon}</div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-neutral-600">{desc}</p>
  </div>
);

export default Home;
