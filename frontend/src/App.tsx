

import Navbar from "./components/Navbar"
import {Routes, Route} from 'react-router-dom'
import Home from "./pages/Home"
import Browse from "./pages/Browse"
import MyLibrary from "./pages/MyLibrary"
import SearchResultsPage from "./pages/SearchResultsPage"
import BookDetails from "./pages/BookDetails"
function App() {


  return (
    <>
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/browse" element={<Browse />} />
      <Route path="/my-library" element={<MyLibrary />} />
      <Route path="/search" element={<SearchResultsPage />} />
      <Route path="/book/:bookId" element={<BookDetails />} />

    </Routes>
     
    </>
  )
}

export default App
