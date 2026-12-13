

import Navbar from "./components/Navbar"
import {Routes, Route} from 'react-router-dom'
import Home from "./pages/Home"
import Browse from "./pages/Browse"
import MyLibrary from "./pages/MyLibrary"
function App() {


  return (
    <>
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/browse" element={<Browse />} />
      <Route path="/my-library" element={<MyLibrary />} />

    </Routes>
     
    </>
  )
}

export default App
