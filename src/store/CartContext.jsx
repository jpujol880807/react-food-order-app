import { createContext, useReducer } from "react";

const CartContext = createContext({
    items: [],
    totalAmount: 0,
    addItem: (item) => { },
    removeItem: (id) => { },
    clearCart: () => { },
})

function cartReducer(state, action) {
    if (action.type === "ADD") {
        const existingCartItemIndex = state.items.findIndex((item) => item.id === action.item.id);
        const existingCartItem = state.items[existingCartItemIndex];
        const updatedItems = [...state.items];
        if (existingCartItemIndex !== -1) {
            const updatedItem = {
                ...existingCartItem,
                quantity: existingCartItem.quantity + 1,
            };
            updatedItems[existingCartItemIndex] = updatedItem;
        } else {
            updatedItems.push({ ...action.item, quantity: 1 });
        }

        return {
            ...state,
            items: updatedItems,
        };
    }
    if (action.type === "REMOVE") {
        const existingCartItemIndex = state.items.findIndex((item) => item.id === action.id);
        const existingCartItem = state.items[existingCartItemIndex];
        if (!existingCartItem) {
            return state;
        }
        if (existingCartItem.quantity === 1) {
            return {
                ...state,
                items: state.items.filter((item) => item.id !== action.id),
            };
        } else {
            const updatedItem = {
                ...existingCartItem,
                quantity: existingCartItem.quantity - 1,
            };
            const updatedItems = [...state.items];
            updatedItems[existingCartItemIndex] = updatedItem;
            return {
                ...state,
                items: updatedItems,
            };
        }

    }
    if (action.type === "CLEAR") {
        return {
            ...state,
            items: [],
        };
    }   

    return state;
}

function CartContextProvider({ children }) {
    const [cartState, dispatchCartAction] = useReducer(cartReducer, {
        items: [],
        totalAmount: 0,
    });

    const cartContextValue = {
        items: cartState.items,
        totalAmount: cartState.totalAmount,
        addItem: (item) => dispatchCartAction({ type: "ADD", item }),
        removeItem: (id) => dispatchCartAction({ type: "REMOVE", id }),
        clearCart: () => dispatchCartAction({ type: "CLEAR" }),
    };

    
    return (
        <CartContext.Provider value={cartContextValue}>
            {children}
        </CartContext.Provider>
    );
}

export { CartContext, CartContextProvider };