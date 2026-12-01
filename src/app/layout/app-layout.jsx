import { Outlet } from 'react-router-dom'
import { AppHeader } from '../../widgets/app-header'

export function AppLayout() {

    return (
        <>
            <AppHeader />
            <main className="max-w-7xl mx-auto">
                <Outlet />
            </main>
        </>
    )
}
