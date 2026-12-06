// Задача 1
const calculateDiscount = (price: number, discountPercentage: number): number => {
    return (price - (price * discountPercentage / 100))
}
console.log(calculateDiscount(300, 20))

const categories: string[] = ['Electronics', 'Clothes', 'Foods', 'Toys']

// Задача 2
type OrderStatus = 'pending' | 'shipped' | 'delivered'
type PaymentMethod = number | string

// Задача 3
interface Product {
    readonly id: number
    title: string
    price: number
    isAvailable: boolean
    colors: string[]
    description?: string
    manufacturer: {
        country: string
        city: string
    }
}

const myProduct: Product = {
    id: 1234,
    title: 'LolKekЧебурек',
    price: 2999,
    isAvailable: true,
    colors: ['red', 'green', 'orange', 'cyan'],
    manufacturer: {
        country: 'Russia',
        city: 'Kiev'
    }
}

// Задача 4
interface User {
    id: number
    name: string
    email: string
}

interface Admin extends User {
    role: 'admin'
    banUser: (username: string) => void
}

const superAdmin: Admin = {
    id: 3424234,
    name: 'John',
    email: 'example@mail.ru',
    role: 'admin',
    banUser: (username) => { }
}

superAdmin.banUser('John')

// Задание 5
const processData = (data: unknown): void => {
    if (typeof data === 'string') {
        console.log(`Данные - строка, длина: ${data.length}`)
    }

    if (typeof data === 'number') {
        console.log(`Данные - число, умноженное на 10: ${data * 10}`)
    }

    if (Array.isArray(data)) {
        console.log(`Данные - массив, элементов: ${data.length}`)
    }

}

processData('Some text')
processData(210)
processData([1, 2, 3])

//Задание 6
interface FullProduct {
    id: number;
    title: string;
    description: string;
    price: number;
    discount?: number;
    inStock: boolean;
}

type ProductPreview = Pick<FullProduct, 'title' | 'price'>
type ProductCreate = Omit<FullProduct, 'id'>
type ProductUpdate = Partial<ProductCreate> 
