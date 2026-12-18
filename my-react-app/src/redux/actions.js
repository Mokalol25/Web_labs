export const addToCart = (printer) => {
    return { 
        type: 'ADD_TO_CART', 
        payload: printer 
    };
};

export const removeFromCart = (printerId) => {
    return { 
        type: 'REMOVE_FROM_CART', 
        payload: printerId 
    };
};


export const toggleFavorite = (printer) => {
    return { 
        type: 'TOGGLE_FAVORITE', 
        payload: printer 
    };
};

export const clearCart = () => {
    return { type: 'CLEAR_CART' };
};