import { useState } from "react";
import { BookOpen, Star } from "lucide-react";
import type { GoogleBook } from "../types/book";
import { Link } from "react-router-dom";

interface BookCardProps {
  book: GoogleBook;
  variant: "table" | "mobile";
}

function BookCard({ book, variant }: BookCardProps) {

    



    
    const {id, volumeInfo} = book
    const bookDetailsPath = `/book/${encodeURIComponent(id)}`;

    
    
  

  const [imageError, setImageError] = useState(false);

 
  const imageUrl =
    volumeInfo.imageLinks?.thumbnail ||
    volumeInfo.imageLinks?.smallThumbnail;

  const bookCover =
    imageUrl && !imageError ? (
      <img
        src={imageUrl}
        alt={volumeInfo.title}
        onError={() => setImageError(true)}
        className="h-[72px] w-[52px] rounded-md object-cover shadow-md"
      />
    ) : (
      <div className="flex h-[72px] w-[52px] shrink-0 items-center justify-center rounded-md bg-[#302744] text-[#E87532]">
        <BookOpen size={24} />
      </div>
    );

  const rating =
    typeof volumeInfo.averageRating === "number" ? (
      <span className="flex items-center gap-2 text-[#F5B942]">
        <Star size={17} fill="currentColor" />
        {volumeInfo.averageRating.toFixed(1)}
      </span>
    ) : (
      <span className="text-[#A49BAF]">Not rated</span>
    );

  if (variant === "mobile") {
    return (
      <div className="flex gap-4 rounded-xl border border-[#40394F] bg-[#171522] p-4" >
        
            <Link to={bookDetailsPath}>
                {bookCover}
            </Link>
            

        
       

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold leading-5 text-[#F5F0E8]">
            <Link to={bookDetailsPath}
            className="hover:text-[#E87532] focus-visible:outline-2 focus-visible:outline-[#E87532]">
                {volumeInfo.title}
            </Link>
            
          </h3>

          <p className="mt-1 text-xs text-[#D0C9D9]">
            {volumeInfo.authors?.join(", ") || "Unknown Author"}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            {rating}

            <span className="text-[#D0C9D9]">
              {volumeInfo.categories?.join(", ") || "Genre unavailable"}
            </span>
          </div>

          <p className="mt-2 text-xs text-[#A49BAF]">
            Published: {volumeInfo.publishedDate || "Date unavailable"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <tr className="border-t border-[#40394F] transition-colors duration-200 hover:bg-[#211D30]">
      <td className="px-6 py-3 align-middle">
        <Link to={bookDetailsPath}>
                {bookCover}
            </Link>
        
      </td>

      <td className="px-6 py-3 text-sm font-medium text-[#F5F0E8]">
        <Link to={bookDetailsPath}
        className="hover:text-[#E87532] focus-visible:outline-2 focus-visible:outline-[#E87532]">
                {volumeInfo.title}
            </Link>
      </td>

      <td className="px-6 py-3 text-sm text-[#D0C9D9]">
        {volumeInfo.authors?.join(", ") || "Unknown Author"}
      </td>

      <td className="px-6 py-3 text-sm">
        {rating}
      </td>

      <td className="px-6 py-3 text-sm text-[#D0C9D9]">
        {volumeInfo.categories?.join(", ") || "Genre unavailable"}
      </td>

      <td className="px-6 py-3 text-sm text-[#D0C9D9]">
        {volumeInfo.publishedDate || "Publication date unavailable"}
      </td>
    </tr>
  );
}

export default BookCard;