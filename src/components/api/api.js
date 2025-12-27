import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    params: {
        appid: import.meta.env.VITE_API_KEY,
        units: 'metric',
    },
});

console.log(import.meta.env.VITE_API_BASE_URL);
console.log(import.meta.env.VITE_API_KEY);

export default api;