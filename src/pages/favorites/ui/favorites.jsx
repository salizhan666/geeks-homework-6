import { ToggleFavoriteHeart } from '../../../features/toggle-favorite'
import { useQuery } from '@tanstack/react-query'
import { favoritesService } from '../../../shared'
import { useSession } from '../../../entities/session'
import { ProductCard } from '../../../entities/product'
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
                    <ProductCard
                        key={product._id}
                        product={product}
                        actions={<ToggleFavoriteHeart product={product} />}
                    />
                ))}
            </div>
        </>
    )
}
