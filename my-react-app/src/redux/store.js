import { createStore } from 'redux';
import cartReducer from './reducers';


const loadState = () => {
    try {
        const serializedState = localStorage.getItem('printshop_redux_state');
        if (serializedState === null) {
            return undefined;
        }
        return JSON.parse(serializedState);
    } catch (err) {
        return undefined;
    }
};

const saveState = (state) => {
    try {
        const serializedState = JSON.stringify(state);
        localStorage.setItem('printshop_redux_state', serializedState);
    } catch (err) {}
};


const persistedState = loadState();

const store = createStore(
    cartReducer,
    persistedState,
    window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

store.subscribe(() => {
    saveState({
        cartItems: store.getState().cartItems,
        favorites: store.getState().favorites
    });
});

export default store;