import api from './axiosConfig';

export interface LoginRequest {
    username: string;
    password: string;
}

export const login = async (data: LoginRequest): Promise<any> => {
    const response = await api.post('/login', data);
    return response.data;
}