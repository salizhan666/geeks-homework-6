import { Navigate, Outlet } from "react-router-dom";
import { useSession } from "../../../entities/session";

export function ProtectedRoute() {
    const isAuthenticated = useSession(state => state.isAuthenticated)

    if (!isAuthenticated) {
        return <Navigate to='/auth' replace />
    }
    
    return <Outlet />
}
