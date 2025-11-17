import { createPagination } from '@/lib/helpers'

// DTO (Data Transfer Object)
// → A DTO is used to *transform* API data into a shape that fits our app.
//
// The API might send us a very detailed student object,
// but our UI might only need a few simple fields.
// This function converts (maps) them into our internal structure.
export function getAllStudentsDTO({ users, ...pagination }: StudentPaginationResponseDTO) {
  return createPagination<Student[]>({
    ...pagination,
    // Convert each "user" object into a simplified "Student" object
    data: users.map((user) => ({
      // Use string interpolation to keep all IDs (numbers) as strings for consistency
      id: `${user.id}`,
      age: `${user.age}`,
      // Merge first, maiden, and last names into one full name
      name: [user.firstName, user.maidenName, user.lastName].join(' '),
      // If company info is missing, show "-"
      role: (user.role ?? '-').charAt(0).toUpperCase() + (user.role ?? '-').slice(1),
      company: user.company?.name ?? '-',
      // Keep email as is
      email: user.email,
    })),
  })
}

export type Role = 'admin' | 'moderator' | 'user'

export interface Hair {
  color: string
  type: string
}

export interface Coordinates {
  lat: number
  lng: number
}

export interface Address {
  address: string
  city: string
  state: string
  stateCode?: string // kadang tidak selalu ada
  postalCode?: string
  coordinates: Coordinates
  country: string
}

export interface Bank {
  cardExpire: string // format MM/YY
  cardNumber: string
  cardType: string
  currency: string
  iban: string
}

export interface Company {
  department?: string
  name: string
  title?: string
  address: Address
}

export interface Crypto {
  coin: string
  wallet: string
  network: string
}

export interface Student {
  id: string
  name: string
  role: string
  company: string
  age: string
  email: string
}

// Name with `DTO` is coming from an API
export interface StudentResponseDTO {
  id: number
  firstName: string
  lastName: string
  maidenName?: string
  age: number
  gender: string
  email: string
  phone: string
  username: string
  password: string
  birthDate: string // ISO-ish string ("1996-5-30")
  image?: string
  bloodGroup?: string
  height?: number
  weight?: number
  eyeColor?: string
  hair: Hair
  ip?: string
  address: Address
  macAddress?: string
  university?: string
  bank?: Bank
  company?: Company
  ein?: string
  ssn?: string
  userAgent?: string
  crypto?: Crypto
  role: Role
}

export interface StudentPaginationResponseDTO {
  users: StudentResponseDTO[]
  total: number
  skip: number
  limit: number
}
