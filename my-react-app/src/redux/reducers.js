const initialState = {
    cartItems: [],
    favorites: []
};

const cartReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'ADD_TO_CART': {
            const exists = state.cartItems.find(item => item.id === action.payload.id);
            if (exists) {
                return {
                    ...state,
                    cartItems: state.cartItems.map(item =>
                        item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
                    )
                };
            }
            return { ...state, cartItems: [...state.cartItems, { ...action.payload, quantity: 1 }] };
        }
        case 'REMOVE_FROM_CART': {
            const item = state.cartItems.find(item => item.id === action.payload);
            if (item && item.quantity > 1) {
                return {
                    ...state,
                    cartItems: state.cartItems.map(i =>
                        i.id === action.payload ? { ...i, quantity: i.quantity - 1 } : i
                    )
                };
            }
            return { ...state, cartItems: state.cartItems.filter(i => i.id !== action.payload) };
        }
        
        case 'TOGGLE_FAVORITE': {
            const exists = state.favorites.find(item => item.id === action.payload.id);
            if (exists) {
                return {
                    ...state,
                    favorites: state.favorites.filter(item => item.id !== action.payload.id)
                };
            }
            return {
                ...state,
                favorites: [...state.favorites, action.payload]
            };
        }

        case 'CLEAR_CART': {
            return {
                ...state,
                cartItems: [] 
            };
        }
        
        default:
            return state;
    }
};

export default cartReducer;