import { useEffect, useRef, useState } from "react"
import type { Request } from "../types/requestTypes"

const demoRequests = [
    { id: 1, title: "Account registration", status: "new" },
    { id: 2, title: "Profile update", status: "approved" },
    { id: 3, title: "Access request", status: "rejected" },
] as const satisfies readonly Request[]

export const useDemoRequests = () => {
    const [requests, setRequests] = useState([...demoRequests])
    const [loading, setLoading] = useState(false)
    const timer = useRef<number | null>(null)

    useEffect(() => () => {
        if (timer.current !== null) window.clearTimeout(timer.current)
    }, [])

    const refresh = () => {
        if (timer.current !== null) return

        setLoading(true)
        timer.current = window.setTimeout(() => {
            setRequests([...demoRequests])
            setLoading(false)
            timer.current = null
        }, 900)
    }

    return { requests, loading, refresh }
}
