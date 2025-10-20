
interface User {
    id : number;
    email: string;
    username: string
}

interface LoginResponse {
    token: string
}

interface AuthState {
    token: string | null;
    user: User | null;
    isLogged: boolean
    login: (token: string, user: User) => void
    logout: () => void
}

export type{AuthState, LoginResponse, User}