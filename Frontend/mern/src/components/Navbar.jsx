
import { Link } from 'react-router-dom';

const Navbar = () => {

  const user = null;

  return (
    <header>
      <div className="container">
        <Link to="/">
          <h1>MERN Blog</h1>
        </Link>
        <nav>
          {user ? (
            <div>
              <span>{user.email}</span>
              <button>Logout</button>
            </div>
          ) : (
            <div>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;