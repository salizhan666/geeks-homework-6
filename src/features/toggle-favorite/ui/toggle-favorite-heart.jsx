import { useToggleFavorite } from '../api/toggle-favorite'
import { Heart } from 'lucide-react'

export const ToggleFavoriteHeart = ({ product }) => {
    const { mutate } = useToggleFavorite()

    return (
        <Heart
            className="text-red-500 cursor-pointer"
            color={product?.isFavorite ? 'red' : 'gray'}
            onClick={() => mutate(product?.isFavorite, product?._id)}
        />
    )
}
