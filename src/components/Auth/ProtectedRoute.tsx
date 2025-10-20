import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import type { ReactNode } from 'react';

interface ProtectedRouteProps {
    element: ReactNode
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({element}) => {
    const isLoggedIn = useAuthStore((state) => state.isLogged);

    if(!isLoggedIn) {
        return <Navigate to="/login" replace state={{from: location.pathname}} />
    }

    return element
}

export {ProtectedRoute}