import { ToggleFavoriteHeart } from '../../../features/toggle-favorite'
import { useQuery } from '@tanstack/react-query'
import { ProductCard, productService } from '../../../entities/product'
import { FilterByCategory, useFilterStore } from '../../../entities/filter-by-category'

export function HomePage() {
    const category = useFilterStore((state) => state.filter.category)

    const { data } = useQuery({
        ...productService.getProductsQueryOptions({ category }),
    })


    return (
        <>
            <FilterByCategory />

            <div className="grid grid-cols-4 gap-4 mt-4">
                {data?.data?.map(product => (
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