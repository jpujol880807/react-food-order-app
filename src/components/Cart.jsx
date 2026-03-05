import { useContext } from "react";
import Modal from "./UI/Modal";
import { CartContext } from "../store/CartContext";

import Button from "./UI/Button";
import UserProgressContext from "../store/UserProgressContext";
import { currencyFormatter } from "../utils/formatting";
import CartItem from "./CartItem";

function Cart() {
    const cartContext = useContext(CartContext);
    const userProgressContext = useContext(UserProgressContext);
    const cartTotal = cartContext.items.reduce((total, item) => total + item.price * item.quantity, 0);
    
    function closeCartHandler() {
        userProgressContext.hideCart();
    }

    function goToCheckoutHandler() {
        userProgressContext.showCheckout();
    }

    return (
        <Modal open={userProgressContext.progress === 'cart'} className="cart" onClose={userProgressContext.progress === 'cart' ? closeCartHandler : null}>
            <h2>Your Cart</h2>
            <ul>
                {cartContext.items.map((item) => (
                    <CartItem 
                        key={item.id} 
                        item={item} 
                        onIncrease={() => cartContext.addItem(item)} 
                        onDecrease={() => cartContext.removeItem(item.id)} 
                    />
                ))}
            </ul>
            <p className="cart-total">
                Total: {currencyFormatter.format(cartTotal)}
            </p>
            <p className="modal-actions">
                <Button textOnly onClick={closeCartHandler}>Close</Button>
                {cartContext.items.length > 0 && <Button onClick={goToCheckoutHandler}>Go to Checkout</Button>}
            </p>
        </Modal>
    );
}

export default Cart;
