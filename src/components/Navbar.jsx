import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <h1>Movie Explorer</h1>
      <ul>
        <li> <Link to="/">Home</Link>  </li>
      <li> <Link to="/favorites">Favorites</Link> </li>
      </ul>
    </nav>
  );
}

export default Navbar;
