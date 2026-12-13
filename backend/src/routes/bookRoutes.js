import express from "express";

const router = express.Router();

router.get("/", async (req, res) => {
  const searchTerm = req.query.search;

  if (!searchTerm || !searchTerm.trim()) {
    return res.status(400).json({
      message: "Please provide a search term",
    });
  }

  const url = new URL("https://www.googleapis.com/books/v1/volumes");

  url.searchParams.set("q", searchTerm.trim());
  url.searchParams.set("key", process.env.GOOGLE_BOOKS_API_KEY);

  try {
    const response = await fetch(url);

    if (!response.ok) {
      return res.status(502).json({
        message: "Google Books returned an unsuccessful response",
      });
    }

    const books = await response.json();

    return res.status(200).json(books);
  } catch (error) {
    console.error("Error fetching books from Google Books:", error);

    return res.status(502).json({
      message: "Unable to reach Google Books right now",
    });
  }
});

export default router;
