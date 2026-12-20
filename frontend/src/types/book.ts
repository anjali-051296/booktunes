
export interface GoogleBook {
  id: string;

  volumeInfo: {
    title: string;
    authors?: string[];
    publisher?: string;
    publishedDate?: string;
    description?: string;
    pageCount?: number;
    categories?: string[];
    averageRating?: number;
    ratingsCount?: number;

    imageLinks?: {
      smallThumbnail?: string;
      thumbnail?: string;
    };

    industryIdentifiers?: {
      type: string;
      identifier: string;
    }[];
  };
}

export interface GoogleBooksResponse {
  totalItems: number;
  items?: GoogleBook[];
}
