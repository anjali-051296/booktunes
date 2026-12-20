
import type { GoogleBooksResponse } from "../types/book";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("VITE_API_BASE_URL is not configured");
}

export async function searchBooks(
  searchTerm: string
): Promise<GoogleBooksResponse> {
  // 1. Validate user input
  const trimmedSearchTerm = searchTerm.trim();

  if (!trimmedSearchTerm) {
    throw new Error("Please enter a valid book name or author.");
  }

  try {
    // 2. Send request to Express backend
    const response = await fetch(
      `${API_BASE_URL}/books?search=${encodeURIComponent(trimmedSearchTerm)}`
    );

    // 3. Handle unsuccessful HTTP responses
    if (!response.ok) {
      let errorMessage = "Unable to fetch books.";

      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } catch {
        // Keep the fallback error message if JSON parsing fails.
      }

      throw new Error(errorMessage);
    }

    // 4. Parse successful response
    const data: GoogleBooksResponse = await response.json();

    return data;

  } catch (error) {
    // 5. Handle invalid JSON in a successful response
    if (error instanceof SyntaxError) {
      throw new Error(
        "Received an invalid response from the server. Please try again."
      );
    }

    // 6. Handle network-level failures
    if (error instanceof TypeError) {
      throw new Error(
        "Unable to connect to the BookTunes server. Please try again."
      );
    }

    // 7. Preserve other Error messages
    if (error instanceof Error) {
      throw error;
    }

    // 8. Handle unexpected thrown values
    throw new Error(
      "Something went wrong while searching for books."
    );
  }
}
