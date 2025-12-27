import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className=" bg-neutral-900 dark:bg-neutral-950 text-neutral-300">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* 🔹 Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* 📚 Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              📚 BookStore
            </h2>
            <p className="text-sm text-neutral-400">
              Discover books, explore authors, and build your personal library
              with a modern book shopping experience.
            </p>
          </div>

          {/* 📖 Explore */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Explore
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/books" className="hover:text-white">
                  Books
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* 🧭 Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Company
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">
                About Us
              </li>
              <li className="hover:text-white cursor-pointer">
                Contact
              </li>
              <li className="hover:text-white cursor-pointer">
                Privacy Policy
              </li>
            </ul>
          </div>

          {/* 🌐 Connect */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Connect
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">
                GitHub
              </li>
              <li className="hover:text-white cursor-pointer">
                LinkedIn
              </li>
              <li className="hover:text-white cursor-pointer">
                Twitter
              </li>
            </ul>
          </div>

        </div>

        {/* 🔻 Divider */}
        <div className="border-t border-neutral-800 my-8"></div>

        {/* 🔹 Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-400">
          <p>
            © {new Date().getFullYear()} BookStore. All rights reserved.
          </p>
          <p>
            Built with ❤️ using React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
