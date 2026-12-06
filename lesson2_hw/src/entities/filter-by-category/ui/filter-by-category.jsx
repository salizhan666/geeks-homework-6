import { useQuery } from '@tanstack/react-query'
import { categoryService } from "../api/category-service"
import { useFilterStore } from "../store/use-filter"

export const FilterByCategory = () => {

    const { data: categories } = useQuery({
        ...categoryService.getCategoriesQueryOptions()
    })

    const setCategory = useFilterStore((state) => state.setCategory)

    return (
        <div className="mt-4 flex flex-col gap-2 max-w-3xs">
            <h2 className="text-lg font-semibold">Category</h2>
            <select className="border border-gray-300 rounded px-2 py-1 w-full" onChange={(e) => setCategory(e.target.value)}>
                <option value="" onClick={() => setCategory(null)}>All Categories</option>

                {categories?.map(category => (
                    <option
                        key={category._id}
                        value={category._id}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        {category.name}
                    </option>
                ))}
            </select>
        </div>
    )
}
