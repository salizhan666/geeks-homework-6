import { useMutation, useQueryClient } from "@tanstack/react-query";
import { favoritesService } from "../../service/favorites-service";
import { productService } from "../../service/product-service";

export function useToggleFavorite() {
    const queryClient = useQueryClient();

    const addMutation = useMutation({
        mutationFn: favoritesService.addToFavorites,
        onSettled() {
            queryClient.invalidateQueries({queryKey: [favoritesService.baseKey]})
            queryClient.invalidateQueries({queryKey: [productService.baseKey]})
        },
    })

    const removeMutation = useMutation({
        mutationFn: favoritesService.removeFromFavorites,
        onSettled() {
            queryClient.invalidateQueries({queryKey: [favoritesService.baseKey]})
            queryClient.invalidateQueries({queryKey: [productService.baseKey]})
        },
    })

    const toggleMutation = (isFavorite, id) => {
        if (isFavorite) {
            removeMutation.mutate(id)
        } else {
            addMutation.mutate(id)
        }
    }

    return {
        mutate: toggleMutation,
        isLoading: addMutation.isPending || removeMutation.isPending,
    }
}