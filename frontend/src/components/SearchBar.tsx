
import { Search } from "lucide-react";
import {useState} from 'react';
import { useNavigate } from "react-router-dom";

interface SearchBarProps {
  initialValue?: string;
}

function SearchBar({ initialValue = "" }: SearchBarProps) {

  const [searchTerm , setSearchTerm] = useState(initialValue);
  const navigate = useNavigate();

  const handleSearch = () =>{
    const trimmedSearchTerm = searchTerm.trim();
    if (!trimmedSearchTerm) {
      return;
    }

     navigate(`/search?q=${encodeURIComponent(trimmedSearchTerm)}`);


  }

  
 



  
  return (
    <form onSubmit={(e)=>{e.preventDefault() 
      handleSearch()
    }
      
    }className="flex w-full min-w-0 max-w-[500px] items-center gap-2.5 rounded-full border border-[#b8b5b2] bg-[#171727] py-[5px] pl-4 pr-[6px] max-[400px]:gap-1.5 max-[400px]:pl-2.5">

      <Search
        className="shrink-0 text-[#f5c58a]"
        size={20}
      />

      <input
        type="search"
        placeholder="Search books by title, author, or keyword"
        id= "search_input"
        value ={searchTerm}
        aria-label="Search books by title, author, or keyword"
        onChange={(e)=> setSearchTerm(e.target.value)}
        
        className="h-[38px] w-full min-w-0 flex-1 border-0 bg-transparent px-1 text-[clamp(0.75rem,1vw,0.9rem)] text-[#f5f0e8] outline-none placeholder:text-[#b8b5b2]"
      />

      <button
        type="submit"
        className="shrink-0 cursor-pointer rounded-full border-0 bg-[#e87532] px-6 py-2.5 text-[0.9rem] font-semibold text-[#0d0e0e] max-[400px]:px-4 max-[400px]:py-[9px]"
        
      >
        Search
      </button>

    </form>
  );
}

export default SearchBar;
