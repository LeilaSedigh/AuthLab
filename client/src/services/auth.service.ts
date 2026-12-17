import { api } from './api';
interface RegisterPayload {
    fullName: string;
    email: string;
    password: string;
}
interface LoginPayload {
    email: string;
    password: string;
}

export const checkHealth = async () => {
    const response = await api.get('/health');
    return response.data;
};

export const getMe = async () => {
    const response = await api.get('/auth/me');
    return response.data;
};

export const register = async (data: RegisterPayload) => {
    const response = await api.post('/auth/register', data);
    return response.data;
};

export const login = async (data: LoginPayload) => {
    const response = await api.post('/auth/login', data);
    return response.data;
};

export const logout = async () => {
    const response = await api.post('/auth/logout');
    return response.data;
};
