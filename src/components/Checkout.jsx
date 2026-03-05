import { useActionState, useContext } from "react";
import { CartContext } from "../store/CartContext";
import { currencyFormatter } from "../utils/formatting";
import Modal from "./UI/Modal";
import Input from "./UI/Input";
import Button from "./UI/Button";
import ErrorComponent from "./ErrorComponent";
import UserProgressContext from "../store/UserProgressContext";
import useHttp from "../hooks/useHttp";

const requestConfig = {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
};

function Checkout() {
    const cartContext = useContext(CartContext);
    const userProgressContext = useContext(UserProgressContext);
    const cartTotal = cartContext.items.reduce((total, item) => total + item.price * item.quantity, 0);

    const {data, loading: isSending, error, sendRequest, clearData} = useHttp('http://localhost:3000/orders', requestConfig,  null);
    
    function closeCheckoutHandler() {
        userProgressContext.hideCheckout();
    }

    function finishCheckoutHandler() {
        userProgressContext.hideCheckout();
        cartContext.clearCart();
        clearData();
    }

    async function checkoutAction(prevState, formData) {
        const customer = Object.fromEntries(formData.entries());
        const orderData = { customer, items: cartContext.items };

        sendRequest({order: orderData});
        // Here you would typically send the orderData to your backend server for processing
    }

    const [formState, formAction, pending] = useActionState(checkoutAction, null);

    const actions = isSending ? <p>Sending order data...</p> : (
        <>
            <Button textOnly type="button" onClick={closeCheckoutHandler}>Close</Button>
            <Button type="submit">Submit Order</Button>
        </>
    );

    if (data && !error && !pending) {
        return (
            <Modal open={userProgressContext.progress === 'checkout'} className="checkout" onClose={finishCheckoutHandler}>
                <h2>Order Successful!</h2>  
                <p>Your order has been placed successfully.</p>
                <div className="modal-actions">
                    <Button onClick={finishCheckoutHandler}>Close</Button>
                </div>
            </Modal>
        );
    }

    return (
        <Modal 
            open={userProgressContext.progress === 'checkout'} 
            className="checkout" 
            onClose={userProgressContext.progress === 'checkout' ? closeCheckoutHandler : null}
        >
            <form action={formAction}>
                <h2>Checkout</h2>
                <p>Total Amount: {currencyFormatter.format(cartTotal)}</p>
                <Input label="Full Name" id="name" type="text" required />
                <Input label="E-Mail Address" id="email" type="email" required />
                <Input label="Street" id="street" type="text" required />
                <div className="control-row">
                    <Input label="Postal Code" id="postal-code" type="text" required />
                    <Input label="City" id="city" type="text" required />
                </div>
                {error && <ErrorComponent title="Failed to submit order" message={error} />}
                <div className="modal-actions">
                    {actions}
                </div>
            </form>
        </Modal>
    );
}

export default Checkout;