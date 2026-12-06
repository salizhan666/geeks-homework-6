import { Button } from '@/shared/ui/button'
import { sexOptions, type FormValues } from '../../types/formTypes'
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/shared/ui/card"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import { Controller, useForm } from 'react-hook-form'
import { RadioGroup, RadioGroupItem } from '@/shared/ui/radio-group'
import { useFormStore } from '../../store/useFormStore'
import { DrawerShadcn } from '../Drawes/DrawerShadcn'

export const FormShadcn = () => {

    const setFormShadcn = useFormStore((state) => state.setFormShadcn)

    const { register, control, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
        mode: 'onChange'
    });

    const onSubmit = (data: FormValues) => {
        console.log(data);
        setFormShadcn(data)
        reset()
    }

    return (
        <Card className='w-full max-w-sm gap-6 [--card-spacing:--spacing(5)]'>
            <CardHeader>
                <CardTitle>Register Form</CardTitle>
                <CardDescription>Form for registering users</CardDescription>
            </CardHeader>
            <CardContent>
                <form id="shadcn-register-form" className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            type="text"
                            placeholder="Your Name"
                            aria-invalid={Boolean(errors.name)}
                            {...register('name', {
                                required: 'Name is required', pattern: {
                                    value: /^\p{L}+$/u,
                                    message: 'You need to use only words (A-z)'
                                }
                            })}
                        />
                        {errors.name && <p role="alert" className="text-sm text-destructive">{errors.name.message}</p>}
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="surname">Surname</Label>
                        <Input
                            id="surname"
                            type="text"
                            placeholder="Your Surname"
                            aria-invalid={Boolean(errors.surname)}
                            {...register('surname', {
                                required: 'Surname is required', pattern: {
                                    value: /^\p{L}+$/u,
                                    message: 'You need to use only words (A-z)'
                                }
                            })}
                        />
                        {errors.surname && <p role="alert" className="text-sm text-destructive">{errors.surname.message}</p>}
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="Your Email"
                            aria-invalid={Boolean(errors.email)}
                            {...register('email', {
                                required: 'Email is required', pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: 'You need to change your email to name@example.com'
                                }
                            })}
                        />
                        {errors.email && <p role="alert" className="text-sm text-destructive">{errors.email.message}</p>}
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="Your Password"
                            aria-invalid={Boolean(errors.password)}
                            {...register('password', {
                                required: 'Password is required', pattern: {
                                    value: /^(?=.*\p{L})(?=.*\d).{8,}$/u,
                                    message: 'Min 8 symbols inculdes words and numbers'
                                }
                            })}
                        />
                        {errors.password && <p role="alert" className="text-sm text-destructive">{errors.password.message}</p>}
                    </div>
                    <div>
                        <Controller
                            name="sex"
                            control={control}
                            rules={{ required: "Select your gender" }}
                            render={({ field, fieldState }) => (
                                <fieldset className="grid gap-2">
                                    <legend className="mb-2 font-medium">Select your gender</legend>
                                    <RadioGroup
                                        name={field.name}
                                        value={field.value ?? ""}
                                        onValueChange={field.onChange}
                                        onBlur={field.onBlur}
                                    >
                                        {sexOptions.map((option) => (
                                            <div key={option} className="flex items-center gap-3">
                                                <RadioGroupItem value={option} id={`sex-${option}`} aria-invalid={fieldState.invalid} />
                                                <Label htmlFor={`sex-${option}`}>{option}</Label>
                                            </div>
                                        ))}
                                    </RadioGroup>
                                    {fieldState.error && (
                                        <p role="alert" className="text-sm text-destructive">{fieldState.error.message}</p>
                                    )}
                                </fieldset>
                            )}
                        />
                    </div>
                </form>
            </CardContent>
            <CardFooter className="grid gap-3">
                <Button type="submit" form="shadcn-register-form" size="lg" className="w-full">
                    Register
                </Button>
                <DrawerShadcn />
            </CardFooter>
        </Card>
    )
}
