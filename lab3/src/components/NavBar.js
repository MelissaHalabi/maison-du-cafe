import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <header>
      <div className="container nav">
        <div className="logo">Maison du cafe</div>

        <nav>
          <ul className="nav-links">
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/menu">Menu</NavLink></li>
            <li><NavLink to="/booking">Booking</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;