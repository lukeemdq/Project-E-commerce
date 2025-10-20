import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../api/ReqApi';
import { useAuthStore } from '../store/useAuthStore';
import type { LoginResponse, User } from '../types/auth';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const login = useAuthStore((state) => state.login)

    const [username, setUsername] = useState('mor_2314'); 
    const [password, setPassword] = useState('83r5^_');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const from = (location.state as {from: string})?.from || '/'

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            const response = await api.post<LoginResponse>(`/auth/login`, {username, password})

            const {token} = response.data;

             const mockUser: User = { id: 1, email: `${username}@exemplo.com`, username };

            login(token, mockUser)
            navigate(from, {replace: true})
        } catch (err) {
            setError('Credenciais inválidas. Tente novamente (mor_2314 / 83r5^_).');
            console.error(err);
        }finally {
            setIsLoading(false)
        }
      
    }

    return (
        <div className="max-w-md mx-auto my-12 p-8 bg-white shadow-xl rounded-lg">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Entrar na Conta</h2>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 flex flex-col">
        <label htmlFor="name">Name</label>
        <input type="text" name="name" id="name" placeholder='name' className='border border-1 p-4 rounded-md'/>
        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password" className='border border-1 p-4 rounded-md'/>
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-purple-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-purple-700 transition disabled:opacity-50"
        >
          {isLoading ? 'Carregando...' : 'Fazer Login'}
        </button>
      </form>
    </div>
    )
}

export {LoginPage}