import { NavLink } from 'react-router-dom'
import { useSession } from '../../../entities/session'
import { useLogout } from '../api/logout-service'

export function AppHeader() {
    const isAuthenticated = useSession((state) => state.isAuthenticated)
    const { logout, isPending } = useLogout()

    const authActions = isAuthenticated ? (
        <button disabled={isPending} onClick={logout}>{isPending ? 'Logging out...' : 'Logout'}</button>
    ) : (
        <NavLink to="/auth">Sign In</NavLink>
    )

    return (    
        <header className="p-4 bg-teal-500">
            <ul className="flex gap-4 text-white font-bold max-w-7xl mx-auto">
                <li>
                    <NavLink to="/">Home</NavLink>
                </li>
                <li>
                    <NavLink to="/favorites">Favorites</NavLink>
                </li>
                <li>
                    <NavLink to="/cart">Cart</NavLink>
                </li>
                <li>
                    <NavLink to="/orders">Orders</NavLink>
                </li>
                <li>
                   {authActions}
                </li>
            </ul>
        </header>
    )
}
