import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { api } from '../api/axios';
import { Animal } from '../types';
import { addToCart } from '../features/cart/cartSlice';
import { toggleWishlist } from '../features/wishlist/wishlistSlice';

export const AnimalsPage = () => {
  const [animals, setAnimals] = useState<Animal[]>([]);
  const dispatch = useDispatch();

  useEffect(() => {
    api.get<Animal[]>('/animals').then(res => setAnimals(res.data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Animals</h1>

      {animals.map(animal => (
        <div key={animal.id} style={{ border: '1px solid #ccc', marginBottom: 10, padding: 10 }}>
          <h3>{animal.name}</h3>
          <p>{animal.description}</p>
          <p>${animal.price}</p>

          <button onClick={() => dispatch(toggleWishlist(animal))}>
            ❤️ Wishlist
          </button>

          {animal.isStock && (
            <button onClick={() => dispatch(addToCart(animal))}>
              Add to Cart
            </button>
          )}
        </div>
      ))}
    </div>
  );
};
