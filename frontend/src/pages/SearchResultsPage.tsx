
import { useSearchParams } from "react-router-dom";
import { searchBooks } from "../services/bookService";
import { useState, useEffect } from "react";
import type { GoogleBook } from "../types/book";
import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";

function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("q");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [bookData, setBookData] = useState<GoogleBook[]>([]);

  useEffect(() => {
    async function fetchBooks() {
      try {
        setLoading(true);
        setError("");

        if (!searchTerm) {
          setBookData([]);
          return;
        }

        const response = await searchBooks(searchTerm);

        setBookData(response.items ?? []);
        console.log("Fetched books:", response.items);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Something went wrong.");
        }

        setBookData([]);
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-[#0D0D12] px-4 py-6 text-[#F5F0E8] sm:px-6 sm:py-8 md:px-12 md:py-10">

      {/* Page Heading */}
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Search Results
      </h1>

      <p className="mt-2 text-sm text-[#B8B2C5] sm:text-base">
        Showing books matching your search
      </p>

      {/* Search Bar */}
      <div className="mt-6 w-full">
  <SearchBar initialValue={searchTerm ?? ""} />
</div>

      {/* Loading State */}
      {loading && (
        <p className="mt-8 text-center text-[#B8B2C5]">
          Searching for books...
        </p>
      )}

      {/* Error State */}
      {!loading && error && (
        <p className="mt-8 text-center text-red-400">
          {error}
        </p>
      )}

      {/* Empty State */}
      {!loading && !error && searchTerm && bookData.length === 0 && (
        <p className="mt-8 text-center text-[#B8B2C5]">
          No books found. Try another search.
        </p>
      )}

      {/* Search Results */}
      {!loading && !error && bookData.length > 0 && (
        <>
          {/* Desktop and Tablet: Table */}
          <div className="mt-8 hidden overflow-x-auto rounded-xl border border-[#514765] md:block">
            <table className="w-full min-w-[1000px] table-fixed border-collapse text-left">

              <thead className="bg-[#302744] text-[#F5B66B]">
                <tr>
                  <th className="w-[12%] px-6 py-4 text-sm font-semibold">
                    Cover
                  </th>
                  <th className="w-[28%] px-6 py-4 text-sm font-semibold">
                    Title
                  </th>
                  <th className="w-[18%] px-6 py-4 text-sm font-semibold">
                    Author
                  </th>
                  <th className="w-[12%] px-6 py-4 text-sm font-semibold">
                    Rating
                  </th>
                  <th className="w-[15%] px-6 py-4 text-sm font-semibold">
                    Genre
                  </th>
                  <th className="w-[15%] px-6 py-4 text-sm font-semibold">
                    Published Date
                  </th>
                </tr>
              </thead>

              <tbody className="bg-[#171522]">
                {bookData.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    variant="table"
                  />
                ))}
              </tbody>

            </table>
          </div>

          {/* Mobile: Book Cards */}
          <div className="mt-6 flex flex-col gap-3 md:hidden">
            {bookData.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                variant="mobile"
              />
            ))}
          </div>
        </>
      )}

    </div>
  );
}

export default SearchResultsPage;
