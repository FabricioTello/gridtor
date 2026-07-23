import api from "./api";

export interface LoginRequest {
    username: string;
    password: string;
}

export interface LoginResponse {
    success: boolean;
    message: string;
    data: {
        access: string;
        refresh: string;
    };
}

export async function login(credentials: LoginRequest) {
    const response = await api.post<LoginResponse>(
        "/auth/login/",
        credentials
    );

    return response.data;
}