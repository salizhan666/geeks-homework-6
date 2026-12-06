import { create } from 'zustand'
import { type FormValues } from '../types/formTypes'

type FormShadcnStore = {
    userDataShadcn: FormValues | null
    userDataAntd: FormValues | null
    setFormShadcn: (userForm: FormValues) => void
    setFormAntd: (userForm: FormValues) => void
}

export const useFormStore = create<FormShadcnStore>()((set) => ({
    userDataShadcn: null,
    userDataAntd: null,

    setFormShadcn: (userForm: FormValues) => set({ userDataShadcn: userForm }),
    setFormAntd: (userForm: FormValues) => set({ userDataAntd: userForm }),
}))
