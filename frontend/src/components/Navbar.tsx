import { Link } from 'react-router-dom';

export const Navbar = () => {
  return (
    <nav style={{ padding: 16, background: '#222' }}>
      <Link style={{ color: 'white', marginRight: 12 }} to="/animals">Animals</Link>
      <Link style={{ color: 'white', marginRight: 12 }} to="/categories">Categories</Link>
      <Link style={{ color: 'white', marginRight: 12 }} to="/wishlist">Wishlist</Link>
      <Link style={{ color: 'white' }} to="/cart">Cart</Link>
    </nav>
  );
};
