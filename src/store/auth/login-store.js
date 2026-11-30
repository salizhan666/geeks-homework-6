import {useMutation, useQueryClient} from '@tanstack/react-query'
import {authService} from '../../service/auth-service.js'
import {useNavigate} from 'react-router-dom'

export function useLogin() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    const loginMutation = useMutation({
        mutationFn: async (loginData) => {
            const res = await authService.login(loginData)
            return res
        },
        onSuccess: (data) => {
            localStorage.setItem('accessToken', data?.accessToken)
            queryClient.invalidateQueries({queryKey: ['products']})
            navigate('/')
        },
        onError: (error) => {
            console.error('Login failed:', error)
            alert('Login failed. Please try again.')
        }
    })

    const handleSubmit = (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)

        const loginData = {
            loginOrEmail: formData.get('loginOrEmail') || "",
            password: formData.get('password') || "",
        }

        loginMutation.mutate(loginData)

        e.target.reset()
    }

    return {
        handleSubmit,
        isPending: loginMutation.isPending,
    }
}