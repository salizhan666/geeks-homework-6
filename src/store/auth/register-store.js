import {useMutation, useQueryClient} from '@tanstack/react-query'
import {authService} from '../../service/auth-service.js'
import {useNavigate} from 'react-router-dom'

export function useRegister() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    const registerMutation = useMutation({
        mutationFn: async (registerData) => {
            const res = await authService.register(registerData)
            return res
        },
        onSuccess: (data) => {
            localStorage.setItem('accessToken', data?.accessToken)
            queryClient.invalidateQueries({queryKey: ['products']})
            navigate('/')
        },
        onError: (error) => {
            console.error('Registration failed:', error)
            alert('Registration failed. Please try again.')
        }
    })

    const handleSubmit = (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)

        const registerData = {
            login: formData.get('login') || "",
            email: formData.get('email') || "",
            password: formData.get('password') || "",
        }

        registerMutation.mutate(registerData)

        e.target.reset()
    }

    return {
        handleSubmit,
        isPending: registerMutation.isPending,
    }
}