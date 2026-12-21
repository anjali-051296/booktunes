import express from "express";
import {
  searchGoogleBooks,
  getGoogleBookById,
} from "../services/googleBooksService.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const searchTerm = req.query.search;

  if (!searchTerm || !searchTerm.trim()) {
    return res.status(400).json({
      message: "Please provide a search term",
    });
  }

  try {
    const books = await searchGoogleBooks(searchTerm);
    return res.status(200).json(books);
  } catch (error) {
    console.error("Error fetching books from Google Books:", error);

    return res.status(502).json({
      message: "Unable to reach Google Books right now",
    });
  }
});

router.get("/:bookId", async (req, res) => {
  const { bookId } = req.params;
  if (!bookId || !bookId.trim()) {
    return res.status(400).json({
      message: "Please provide the book id",
    });
  }

  try {
    const bookDetails = await getGoogleBookById(bookId);
    return res.status(200).json(bookDetails);
  } catch (error) {
    console.error("Error fetching book details from Google Books:", error);

    const statusCode = error.status === 404 ? 404 : 502;

    return res.status(statusCode).json({
      message:
        statusCode === 404
          ? "Book not found"
          : "Unable to reach Google Books right now",
    });
  }
});

export default router;
