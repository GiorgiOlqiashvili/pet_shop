import { useSelector } from 'react-redux';
import { RootState } from '../app/store';

export const WishlistPage = () => {
  const wishlist = useSelector((state: RootState) => state.wishlist);

  return (
    <div style={{ padding: 20 }}>
      <h1>Wishlist</h1>
      {wishlist.map(a => (
        <p key={a.id}>{a.name}</p>
      ))}
    </div>
  );
};
