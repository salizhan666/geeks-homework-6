export const sexOptions = ['male', 'female', 'spongeBob'] as const

export interface FormValues {
    name: string
    surname: string
    email: string
    password: string
    sex: (typeof sexOptions)[number]
}