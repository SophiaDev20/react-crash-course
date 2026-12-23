import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Users from "./pages/Users";
import Nav from "./components/Nav";

function App() {
  return (
      <div>
        <Router>
          <Nav/>
          <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/users/:username" element={<Users />}/>

          </Routes>

        </Router>
      </div>
  
)}

export default App;
