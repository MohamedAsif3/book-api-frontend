import { BrowserRouter,Route,Routes } from "react-router"
import Home from "./components/Home"
import Navbar from "./components/Navbar"
import About from "./components/About"
import AddBook from "./components/AddBook"


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/about" element={<About />}/>
        <Route path="/add-book" element={<AddBook/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
