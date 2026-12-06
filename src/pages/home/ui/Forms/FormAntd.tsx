import { Button, Card, Form, Input, Radio } from 'antd'
import { sexOptions, type FormValues } from '../../types/formTypes'
import { DrawerAntd } from '../Drawes/DrawerAntd'
import { useFormStore } from '../../store/useFormStore'

const lettersOnly = {
    pattern: /^\p{L}+$/u,
    message: 'Use only letters',
}

export const FormAntd = () => {

    const [form] = Form.useForm<FormValues>();

    const setFormAntd = useFormStore((state) => state.setFormAntd)

    const onFinish = (data: FormValues) => {
        console.log(data)
        setFormAntd(data)
        form.resetFields();
    }

    return (

        <Card
            title="Register Form"
            className="w-full min-w-0 max-w-sm"
            styles={{ header: { paddingInline: 20 }, body: { padding: 20 } }}
        >
            <Form<FormValues>
                form={form}
                name="antd-register"
                layout="vertical"
                className="grid gap-5"
                initialValues={{ sex: sexOptions[0] }}
                validateTrigger={[]}
                onFinish={onFinish}
                noValidate
            >
                <Form.Item<FormValues>
                    name="name"
                    label="Name"
                    style={{ marginBottom: 0 }}
                    rules={[{ required: true, message: 'Name is required' }, lettersOnly]}
                >
                    <Input placeholder="Your name" />
                </Form.Item>

                <Form.Item<FormValues>
                    name="surname"
                    label="Surname"
                    style={{ marginBottom: 0 }}
                    rules={[{ required: true, message: 'Surname is required' }, lettersOnly]}
                >
                    <Input placeholder="Your surname" />
                </Form.Item>

                <Form.Item<FormValues>
                    name="email"
                    label="Email"
                    style={{ marginBottom: 0 }}
                    rules={[
                        { required: true, message: 'Email is required' },
                        { pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Use the format name@example.com' },
                    ]}
                >
                    <Input type="email" placeholder="Your email" />
                </Form.Item>

                <Form.Item<FormValues>
                    name="password"
                    label="Password"
                    style={{ marginBottom: 0 }}
                    rules={[
                        { required: true, message: 'Password is required' },
                        {
                            pattern: /^(?=.*\p{L})(?=.*\d).{8,}$/u,
                            message: 'Use at least 8 characters, including a letter and a number',
                        },
                    ]}
                >
                    <Input.Password placeholder="Your password" />
                </Form.Item>

                <Form.Item<FormValues>
                    name="sex"
                    label="Select your gender"
                    style={{ marginBottom: 0 }}
                    rules={[{ required: true, message: 'Select your gender' }]}
                >
                    <Radio.Group
                        vertical
                        role="radiogroup"
                        aria-label="Select your gender"
                        options={sexOptions.map((option) => ({ value: option, label: option }))}
                    />
                </Form.Item>

                <Button type="primary" htmlType="submit" block>Register</Button>
                <DrawerAntd />
            </Form>
        </Card>
    )
}
