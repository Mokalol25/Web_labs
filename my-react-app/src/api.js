import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api'; 

export const getPrinters = async (type, brand) => {
    const url = `${BASE_URL}/printers`;
    const queryParams = {};

    if (type && type !== 'all') queryParams.type = type;
    if (brand && brand !== 'all') queryParams.brand = brand;

    const response = await axios.get(url, { params: queryParams });
    return response.data;
};

export const createOrder = async (orderData) => {
    try {
        const url = `${BASE_URL}/orders`;
        const response = await axios.post(url, orderData);
        return response.data;
    } catch (error) {
        console.error('Помилка при відправці замовлення:', error);
        throw error;
    }
};