import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Faculty from "./components/Faculty";
import Previous from "./components/Previous"
import Books from "./components/Books";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sn" element={<Faculty />} />
         <Route path="/pyq" element={<Previous/>} />
          <Route path="/books" element={<Books/>} />
         
      </Routes>
    </Router>
  );
}

export default App;