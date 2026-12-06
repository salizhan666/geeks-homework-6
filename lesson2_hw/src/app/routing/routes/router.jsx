import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '../../layout/'
import { HomePage } from '../../../pages/home'
import { FavoritesPage } from '../../../pages/favorites'
import { CartPage } from '../../../pages/cart'
import { OrdersPage } from '../../../pages/order'
import { AuthPage } from '../../../pages/auth'
import { ProtectedRoute } from '../protected-route/'

export const routes = createBrowserRouter([
    {
        path: '/',
        Component: AppLayout,
        children: [
            { index: true, Component: HomePage },
            { path: 'auth', Component: AuthPage },
            {
                Component: ProtectedRoute,
                children: [
                    { path: 'favorites', Component: FavoritesPage },
                    { path: 'cart', Component: CartPage },
                    { path: 'orders', Component: OrdersPage },
                ]
            },
            { path: '*', element: <h1>404</h1> }
        ]
    }
])
