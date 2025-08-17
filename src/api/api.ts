import axios from "axios";

const apiClient = axios.create({
    baseURL: 'https://fakestoreapi.com',
    headers: {
        'Content-Type': 'application/json',
    },
});

//получаем токен
export const loginUser = async (username: string, password: string): Promise<string | null> => {
    try {
        const res = await apiClient.post('/auth/login', { username, password });
        return res.data?.token || null;
    } catch (err) {
        console.error('Login error:', err);
        return null;
    }
};


// получаем все продукты
export const getAllProducts = async (token: string) => {
    try {
        const res = await apiClient.get('/products', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return res.data;
    } catch (err) {
        console.error('Get products error:', err);
        return [];
    }
};