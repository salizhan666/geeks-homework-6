export type RequestStatus = "new" | "approved" | "rejected"

export type Request = {
    id: number
    title: string
    status: RequestStatus
}

export type RequestStatusStyle = {
    label: string
    color: string
    className: string
}

export type StatusBadgeProps = {
    status: RequestStatus
    variant?: "antd" | "shadcn"
}
