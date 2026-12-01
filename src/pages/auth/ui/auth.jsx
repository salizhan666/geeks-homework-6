import { useAppSearchParams } from '../../../shared'
import { LoginForm } from '../../../features/login'
import { RegisterForm } from '../../../features/register'

export function AuthPage() {
    const { get } = useAppSearchParams()

    const mode = get('step') || 'login'

    const forms = {
        login: <LoginForm />,
        register: <RegisterForm />,
    }

    return forms[mode]
}
