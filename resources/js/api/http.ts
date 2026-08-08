import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL as string;
 export const api = axios.create({
    baseURL: apiUrl,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    withCredentials: true,
 })

 api.interceptors.request.use(
    (response) => response,
    (error) => {
            if (error.response?.status === 401) {
                console.warn('Сессия истекла! Перенаправляем на вход...');
            }
            return Promise.reject(error);
        }
    )
