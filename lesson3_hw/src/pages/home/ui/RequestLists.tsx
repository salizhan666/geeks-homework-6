import { Button as AntdButton, Card as AntdCard, Flex, Tag, Typography } from "antd"
import { Button } from "@/shared/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/shared/ui/card"
import { useDemoRequests } from "../service/useDemoRequests"
import type { RequestStatus, RequestStatusStyle, StatusBadgeProps } from "../types/requestTypes"

const statuses = {
    new: { label: "New", color: "blue", className: "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200" },
    approved: { label: "Approved", color: "green", className: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200" },
    rejected: { label: "Rejected", color: "red", className: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200" },
} satisfies Record<RequestStatus, RequestStatusStyle>

const StatusBadge = ({ status, variant = "shadcn" }: StatusBadgeProps) => {
    const { label, color, className } = statuses[status]

    return variant === "antd" ? (
        <Tag color={color} className="m-0">{label}</Tag>
    ) : (
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${className}`}>
            {label}
        </span>
    )
}

export const RequestsShadcn = () => {
    const { requests, loading, refresh } = useDemoRequests()

    return (
        <Card className="w-full max-w-sm">
            <CardHeader><h3 className="text-base font-semibold">Requests</h3></CardHeader>
            <CardContent>
                <ul role="list" aria-busy={loading} className="divide-y divide-border">
                    {requests.map(({ id, title, status }) => (
                        <li key={id} className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0">
                            <span>{title}</span>
                            <StatusBadge status={status} />
                        </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter>
                <Button type="button" variant="outline" disabled={loading} onClick={refresh} className="w-full">
                    {loading && <span aria-hidden="true" className="size-4 rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin" />}
                    {loading ? "Refreshing…" : "Refresh"}
                </Button>
            </CardFooter>
        </Card>
    )
}

export const RequestsAntd = () => {
    const { requests, loading, refresh } = useDemoRequests()

    return (
        <AntdCard title={<h3>Requests</h3>} className="w-full max-w-sm" styles={{ body: { padding: 20 } }}>
            <Flex vertical gap="middle">
                <ul role="list" aria-busy={loading} className="divide-y divide-border">
                    {requests.map(({ id, title, status }) => (
                        <li key={id} className="py-3 first:pt-0 last:pb-0">
                            <Flex align="center" justify="space-between" gap="small" wrap>
                                <Typography.Text>{title}</Typography.Text>
                                <StatusBadge status={status} variant="antd" />
                            </Flex>
                        </li>
                    ))}
                </ul>
                <AntdButton htmlType="button" block loading={loading} disabled={loading} onClick={refresh}>
                    {loading ? "Refreshing…" : "Refresh"}
                </AntdButton>
            </Flex>
        </AntdCard>
    )
}
