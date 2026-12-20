import { useSearchParams } from "react-router-dom"
import { searchBooks } from "../services/bookService";
import {useState, useEffect} from 'react';
import type { GoogleBook } from "../types/book";
import SearchBar from "../components/SearchBar";
function SearchResultsPage(){
    const [searchParams] = useSearchParams();
    const searchTerm = searchParams.get('q');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("")

    const [bookData , setBookData] = useState<GoogleBook[]>([])

    useEffect( ()=> {

        async function fetchBooks(){
            try{
                setLoading(true)
                setError("")

                if(!searchTerm){
                    setBookData([]);
                    return
                }

                const response = await searchBooks(searchTerm)

                setBookData(response.items ?? [])
                console.log("Fetched books:", response.items);

            } catch(error){
                if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Something went wrong.");
      }

      setBookData([]);

            }finally{
                setLoading(false);
            }
        }
        fetchBooks()

        
    },[searchTerm])


    return(
        <div>
            <h1>Search Results Page</h1>
            <p>Searching for {searchTerm}</p>
            <SearchBar initialValue={searchTerm ?? ""} />
        </div>
    )
}

export default SearchResultsPage