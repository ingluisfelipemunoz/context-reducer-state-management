import { createContext, useState, useReducer } from "react";
import { DUMMY_PRODUCTS } from "../dummy-products";
export const CartContext = createContext({
    items: [],
    addItemToCart: (id) => {},
    updateCartItemQuantity: (id, amount) => {}
});

function shoppingCartReducer(state, action) {
    switch(action.type) {
        case "ADD_ITEM":
            const id = action.payload;
            const updatedAddItems = [...state.items];

            const existingCartItemIndex = updatedAddItems.findIndex(
                (cartItem) => cartItem.id === id
            );
            const existingCartItem = updatedAddItems[existingCartItemIndex];

            if (existingCartItem) {
                const updatedItem = {
                ...existingCartItem,
                quantity: existingCartItem.quantity + 1,
                };
                updatedAddItems[existingCartItemIndex] = updatedItem;
            } else {
                const product = DUMMY_PRODUCTS.find((product) => product.id === id);
                updatedAddItems.push({
                id: id,
                name: product.title,
                price: product.price,
                quantity: 1,
                });
            }

            return {
                ...state,
                items: updatedAddItems,
            }; 
        case "UPDATE_ITEM":
            const updatedItems = [...state.items];
            const {productId, amount} = action.payload;
            const updatedItemIndex = updatedItems.findIndex(
                (item) => item.id === productId
            );

            const updatedItem = {
                ...updatedItems[updatedItemIndex],
            };

            updatedItem.quantity += amount;

            if (updatedItem.quantity <= 0) {
                updatedItems.splice(updatedItemIndex, 1);
            } else {
                updatedItems[updatedItemIndex] = updatedItem;
            }

            return {
                ...state,
                items: updatedItems,
            };
            
    }
    return state;
}

export default function CartContextProvider({children}) {
    const [ shoppingCartState, shoppingCartDispatch ] = useReducer(shoppingCartReducer, {items: []});

  function handleAddItemToCart(id) {
    shoppingCartDispatch({type: "ADD_ITEM", payload: id});
  }

  function handleUpdateCartItemQuantity(productId, amount) {
    shoppingCartDispatch({type: "UPDATE_ITEM", payload: {productId, amount}});
  }

  const contextValue = {
    items: shoppingCartState.items,
    addItemToCart: handleAddItemToCart,
    updateCartItemQuantity: handleUpdateCartItemQuantity
  }
    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
}





