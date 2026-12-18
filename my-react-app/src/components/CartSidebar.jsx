import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart } from '../redux/actions';
import PrimaryButton from './PrimaryButton';
import './CartSidebar.css';

export default function CartSidebar() {
  const cartItems = useSelector(state => state.cartItems);
  const dispatch = useDispatch();
  
  const navigate = useNavigate(); 

  const totalSum = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleQuantity = (item, change) => {
    if (change === 1) {
      dispatch(addToCart(item));
    } else {
      dispatch(removeFromCart(item.id));
    }
  };

  return (
    <div className="sidebar-wrapper">
      <div className="cart-sidebar">
        <h3>Кошик</h3>
        {cartItems.length === 0 ? (
          <p className="empty-cart">Ваш кошик порожній.</p>
        ) : (
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <span>{item.price * item.quantity} ₴</span>
                </div>
                <div className="cart-item-controls">
                  <button onClick={() => handleQuantity(item, -1)}>-</button>
                  <span>{item.quantity} шт.</span>
                  <button onClick={() => handleQuantity(item, 1)}>+</button>
                </div>
              </div>
            ))}
            <div className="cart-total-sidebar">
              <strong>Разом: {totalSum} ₴</strong>
            </div>
            
            <PrimaryButton className="checkout-btn" onClick={() => navigate('/checkout')}>
              Оплатити
            </PrimaryButton>
            
          </div>
        )}
      </div>
    </div>
  );
}