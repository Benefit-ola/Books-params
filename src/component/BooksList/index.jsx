import { Link } from "react-router-dom";
import book1 from "../../assets/book1.jpg";
import book2 from "../../assets/book2.jpg";
import book3 from "../../assets/book3.jpg";
import book4 from "../../assets/book4.jpg";
import book5 from "../../assets/book5.jpg";
import book6 from "../../assets/book6.jpg";
import book7 from "../../assets/book7.jpg";
import book8 from "../../assets/book8.jpg";

const books = [
  { id: 1, image: book1, BookName: "In the Heart of the Sea",       author: "Nathaniel Philbrick",  genre: "History" },
  { id: 2, image: book2, BookName: "The Adventures of Tom Sawyer",  author: "Mark Twain",           genre: "Classic" },
  { id: 3, image: book3, BookName: "When Breath Becomes Air",       author: "Paul Kalanithi",       genre: "Memoir" },
  { id: 4, image: book4, BookName: "Encyclopedia Brown",            author: "Donald J. Sobol",      genre: "Mystery" },
  { id: 5, image: book5, BookName: "Diet for a Small Planet",       author: "Frances Moore Lappé",  genre: "Non-fiction" },
  { id: 6, image: book6, BookName: "Youth",                         author: "J. M. Coetzee",        genre: "Fiction" },
  { id: 7, image: book7, BookName: "The Last Unicorn",              author: "Peter S. Beagle",      genre: "Fantasy" },
  { id: 8, image: book8, BookName: "Charlotte's Web",               author: "E. B. White",          genre: "Classic" },
];

const BookList = () => {
  return (
    <div className="min-h-screen bg-[#fdfcfb]">

      {/* ── HERO BANNER ── */}
      <div className="bg-gray-950 px-6 py-16 md:py-24 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="h-[1px] w-8 bg-[#D63384]" />
          <span className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#D63384]">
            Book Collection
          </span>
          <span className="h-[1px] w-8 bg-[#D63384]" />
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4">
          Discover <span className="text-[#D63384]">Books</span>
        </h1>
        <p className="text-gray-400 text-sm md:text-base max-w-md mx-auto leading-relaxed">
          A curated collection of books across history, memoir, fiction and more.
          Click any book to read more about it.
        </p>
      </div>

      {/* ── BOOK GRID ── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14">
        <p className="text-xs text-gray-400 mb-8 uppercase tracking-widest">
          {books.length} books
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {books.map((book) => (
            <Link key={book.id} to={`/book/${book.id}`} className="group block">
              <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">

                {/* cover image */}
                <div className="relative overflow-hidden h-56">
                  <img
                    src={book.image}
                    alt={book.BookName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* genre badge */}
                  <span className="absolute top-3 left-3 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-gray-700 border border-gray-100">
                    {book.genre}
                  </span>
                </div>

                {/* info */}
                <div className="p-4">
                  <h2 className="text-sm font-bold text-gray-900 leading-snug mb-1 group-hover:text-[#D63384] transition-colors line-clamp-2">
                    {book.BookName}
                  </h2>
                  <p className="text-xs text-gray-400">{book.author}</p>

                  <div className="mt-3 pt-3 border-t border-gray-50 text-xs text-[#D63384] font-medium flex items-center gap-1">
                    Read more
                    <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookList;
