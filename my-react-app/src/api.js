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



