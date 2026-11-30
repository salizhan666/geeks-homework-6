import {useQuery} from '@tanstack/react-query'
import {favoritesService} from '../service/favorites-service.js'
import {ProductCard} from '../components/product-card.jsx'
import { useSession } from '../hooks/use-session.js'
import { Navigate } from 'react-router-dom'

export function FavoritesPage() {
    const { data, refetch } = useQuery({
        ...favoritesService.getFavoritesQueryOptions(),
    })

    const isAuthenticated = useSession(state => state.isAuthenticated)

    if (!isAuthenticated) {
        return <Navigate to='/auth' replace />
    }

    return (
        <>
            <h1>FavoritesPage</h1>
            <button onClick={refetch}>Refetch</button>

            <div className="grid grid-cols-4 gap-4 mt-4">
                {data?.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </>
    )
}
