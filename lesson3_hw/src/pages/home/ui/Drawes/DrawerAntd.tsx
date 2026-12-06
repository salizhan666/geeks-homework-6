import { useState } from 'react'
import { Avatar, Button, Card, Descriptions, Drawer, Empty, Flex, Typography } from 'antd'
import { useFormStore } from '../../store/useFormStore'

export const DrawerAntd = () => {
    const [open, setOpen] = useState(false)
    const userData = useFormStore((state) => state.userDataAntd)

    const closeDrawer = () => setOpen(false)

    return (
        <>
            <Button htmlType="button" block onClick={() => setOpen(true)}>
                View user details
            </Button>
            <Drawer
                title="User details"
                closable={{ 'aria-label': 'Close user details' }}
                onClose={closeDrawer}
                open={open}
                footer={<Button htmlType="button" block onClick={closeDrawer}>Close</Button>}
            >
                {userData ? (
                    <Card size="small">
                        <Flex align="center" gap="middle" className="mb-4 border-b border-border pb-4">
                            <Avatar size={40} aria-hidden="true" className="shrink-0 uppercase">
                                {userData.name.charAt(0)}{userData.surname.charAt(0)}
                            </Avatar>
                            <Typography.Text strong className="min-w-0 wrap-anywhere">
                                {userData.name} {userData.surname}
                            </Typography.Text>
                        </Flex>
                        <Descriptions
                            column={1}
                            layout="vertical"
                            size="small"
                            colon={false}
                            items={[
                                { key: 'email', label: 'Email', children: <span className="wrap-anywhere">{userData.email}</span> },
                                { key: 'gender', label: 'Gender', children: userData.sex },
                            ]}
                        />
                    </Card>
                ) : (
                    <Empty
                        image={Empty.PRESENTED_IMAGE_SIMPLE}
                        description="Submit the registration form to see the user details here."
                    />
                )}
            </Drawer>
        </>
    )
}
