import express from "express";
import { searchGoogleBooks } from "../services/googleBooksService.js";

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

export default router;
