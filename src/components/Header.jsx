import logoImg from "../assets/logo.jpg";
import Button from "./UI/Button";
import { useContext } from "react";
import { CartContext } from "../store/CartContext";
import UserProgressContext from "../store/UserProgressContext";

export default function Header() {
    const cartContext = useContext(CartContext);
    const userProgressContext = useContext(UserProgressContext);

    const totalItems = cartContext.items.reduce((total, item) => total + item.quantity, 0);

    function showCartHandler() {
        userProgressContext.showCart();
    }

    return (
        <header id="main-header">
            <div id="title">
                <img src={logoImg} alt="A restaurant" />
                <h1>Food Order App</h1>
            </div>
            <nav>
                <Button textOnly onClick={showCartHandler}>Cart ({totalItems})</Button>
            </nav>
        </header>
    );
} 