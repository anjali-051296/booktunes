export async function searchGoogleBooks(searchTerm) {
  const url = new URL("https://www.googleapis.com/books/v1/volumes");
  url.searchParams.set("q", searchTerm.trim());
  url.searchParams.set("key", process.env.GOOGLE_BOOKS_API_KEY);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Google Books returned an unsuccessful response");
  }

  const books = await response.json();

  return books;
}

export async function getGoogleBookById(bookId) {
  const url = new URL(
    `https://www.googleapis.com/books/v1/volumes/${encodeURIComponent(bookId)}`,
  );
  url.searchParams.set("key", process.env.GOOGLE_BOOKS_API_KEY);

  const response = await fetch(url);
  if (!response.ok) {
    const error = new Error("Google Books request failed");
    error.status = response.status;
    throw error;
  }

  const bookdetails = await response.json();

  return bookdetails;
}
