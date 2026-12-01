import { useMutation, useQueryClient } from '@tanstack/react-query'
import { authService } from '../../../shared'
import { useSession } from '../../../entities/session'
import { useNavigate } from 'react-router-dom'

export function useLogout() {
    const queryClient = useQueryClient();
    const navigate = useNavigate()
    const clearSession = useSession(state => state.reset)

    const logoutMutation = useMutation({
        mutationFn: authService.logout,
        onSuccess: () => {
            localStorage.removeItem('accessToken')
            queryClient.clear()
            clearSession()
            navigate('/auth')
        }
    })

    return {
        logout: logoutMutation.mutate,
        isPending: logoutMutation.isPending,
    }
}
