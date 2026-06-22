import { useParams, Link } from "react-router-dom";
import { BiArrowBack, BiBookOpen } from "react-icons/bi";
import book1 from "../../assets/book1.jpg";
import book2 from "../../assets/book2.jpg";
import book3 from "../../assets/book3.jpg";
import book4 from "../../assets/book4.jpg";
import book5 from "../../assets/book5.jpg";
import book6 from "../../assets/book6.jpg";
import book7 from "../../assets/book7.jpg";
import book8 from "../../assets/book8.jpg";

const books = [
  {
    id: 1,
    image: book1,
    BookName: "In the Heart of the Sea",
    author: "Nathaniel Philbrick",
    genre: "History",
    year: "2000",
    pages: "302",
    AboutTheBook:
      "In 1820, the whaleship Essex was rammed and sunk by an angry sperm whale, leaving the desperate crew to drift for more than ninety days in three tiny boats. Nathaniel Philbrick uses little-known documents and vivid details about the Nantucket whaling tradition to reveal the chilling facts of this infamous maritime disaster.",
  },
  {
    id: 2,
    image: book2,
    BookName: "The Adventures of Tom Sawyer",
    author: "Mark Twain",
    genre: "Classic",
    year: "1876",
    pages: "274",
    AboutTheBook:
      "A consummate prankster with a quick wit, Tom Sawyer dreams of a bigger fate than simply being a rich boy. Yet through the novel's humorous escapades — from the famous episode of the whitewashed fence to the trial of Injun Joe — Mark Twain explores the deeper themes of the adult world, one of dishonesty and superstition, murder and revenge, starvation and slavery.",
  },
  {
    id: 3,
    image: book3,
    BookName: "When Breath Becomes Air",
    author: "Paul Kalanithi",
    genre: "Memoir",
    year: "2016",
    pages: "228",
    AboutTheBook:
      "What makes life worth living in the face of death? What do you do when the future, no longer a ladder toward your goals in life, flattens out into a perpetual present? What does it mean to have a child, to nurture a new life as another fades away? These are some of the questions Kalanithi wrestles with in this profoundly moving, exquisitely observed memoir.",
  },
  {
    id: 4,
    image: book4,
    BookName: "Encyclopedia Brown, Boy Detective",
    author: "Donald J. Sobol",
    genre: "Mystery",
    year: "1963",
    pages: "96",
    AboutTheBook:
      "Leroy Brown, aka Encyclopedia Brown, is Idaville's ten-year-old star detective. With an uncanny knack for trivia, he solves mysteries for the neighbourhood kids through his own detective agency. But his dad also happens to be the chief of the Idaville police department, and every night around the dinner table, the cases get even more interesting.",
  },
  {
    id: 5,
    image: book5,
    BookName: "Diet for a Small Planet",
    author: "Frances Moore Lappé",
    genre: "Non-fiction",
    year: "1971",
    pages: "512",
    AboutTheBook:
      "In 1971, Diet for a Small Planet broke new ground, revealing how our everyday acts are a form of power to create health for ourselves and our planet. This extraordinary book first exposed the needless waste built into a meat-centred diet.",
  },
  {
    id: 6,
    image: book6,
    BookName: "Youth",
    author: "J. M. Coetzee",
    genre: "Fiction",
    year: "2002",
    pages: "182",
    AboutTheBook:
      "The narrator of Youth has long been plotting an escape — from the stifling love of his overbearing mother, a father whose failures haunt him, and what he is sure is impending revolution in his native country of South Africa.",
  },
  {
    id: 7,
    image: book7,
    BookName: "The Last Unicorn",
    author: "Peter S. Beagle",
    genre: "Fantasy",
    year: "1968",
    pages: "294",
    AboutTheBook:
      "A unicorn, fearing she is the last of her kind, sets out on a journey to find others of her species. Along the way she encounters a bumbling magician, a fierce outlaw woman, and a melancholy prince — a timeless fantasy novel beloved by generations.",
  },
  {
    id: 8,
    image: book8,
    BookName: "Charlotte's Web",
    author: "E. B. White",
    genre: "Classic",
    year: "1952",
    pages: "184",
    AboutTheBook:
      "This timeless story of the pig named Wilbur and the wise spider named Charlotte who saved him has continued to warm the hearts of readers everywhere. A tender novel about friendship, loyalty, and the passage of time.",
  },
];

const BookInfo = () => {
  const { id } = useParams();
  const book = books.find((b) => b.id === Number(id));

  if (!book) return (
    <div className="min-h-screen bg-[#fdfcfb] flex flex-col items-center justify-center gap-4">
      <p className="text-4xl">📚</p>
      <p className="text-gray-500 text-sm">Book not found.</p>
      <Link to="/" className="text-sm text-[#D63384] hover:underline">← Back to books</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#fdfcfb]">

      {/* back button */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 pt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#D63384] transition-colors mb-8"
        >
          <BiArrowBack />
          Back to books
        </Link>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* LEFT — COVER IMAGE */}
          <div className="flex flex-col gap-4">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={book.image}
                alt={book.BookName}
                className="w-full h-[420px] md:h-[500px] object-cover"
              />
              {/* genre badge */}
              <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-gray-100 text-gray-700">
                {book.genre}
              </span>
            </div>

            {/* book stats */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Author",    value: book.author },
                { label: "Genre",     value: book.genre },
                { label: "Published", value: book.year },
                { label: "Pages",     value: book.pages },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm"
                >
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                    {stat.label}
                  </p>
                  <p className="text-sm font-semibold text-gray-800">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — DETAILS */}
          <div className="flex flex-col gap-6">

            {/* title */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-[1px] w-6 bg-[#D63384]" />
                <span className="text-[10px] uppercase tracking-widest text-[#D63384] font-medium">
                  {book.genre}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight mb-2">
                {book.BookName}
              </h1>
              <p className="text-gray-400 text-sm">by {book.author}</p>
            </div>

            {/* about */}
            <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <BiBookOpen className="text-[#D63384] text-lg" />
                <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest">
                  About this book
                </h2>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {book.AboutTheBook}
              </p>
            </div>

            {/* navigation between books */}
            <div className="flex gap-3">
              {book.id > 1 && (
                <Link
                  to={`/book/${book.id - 1}`}
                  className="flex-1 text-center px-4 py-3 rounded-full border border-gray-200 text-gray-500 text-sm font-medium hover:border-[#D63384] hover:text-[#D63384] transition-all duration-300"
                >
                  ← Previous
                </Link>
              )}
              {book.id < books.length && (
                <Link
                  to={`/book/${book.id + 1}`}
                  className="flex-1 text-center px-4 py-3 rounded-full bg-[#D63384] text-white text-sm font-medium hover:bg-[#b02670] transition-colors duration-300 shadow-md shadow-pink-200"
                >
                  Next →
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookInfo;
