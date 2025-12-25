import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../app/store';
import { clearCart } from '../features/cart/cartSlice';

export const CartPage = () => {
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: 20 }}>
      <h1>Cart</h1>

      {cart.map(item => (
        <p key={item.id}>
          {item.name} x {item.quantity}
        </p>
      ))}

      <h3>Total: ${total}</h3>

      <button onClick={() => dispatch(clearCart())}>Buy Now</button>
    </div>
  );
};
