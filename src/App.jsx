import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Duas from "./pages/Duas.jsx";
import About from "./pages/About.jsx";
import { GiPrayerBeads } from "react-icons/gi";

export default function App() {
  return (
    <>
      <header className="header">
        <nav className="nav">
          <div className="brand">
            <GiPrayerBeads size={22} />
           <span>NSDA React Task 1</span>

          </div>
          <div className="menu">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/duas">Duas</NavLink>
            <NavLink to="/about">About</NavLink>
          </div>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/duas" element={<Duas />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </>
  );
}
