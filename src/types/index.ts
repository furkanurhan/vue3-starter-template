export interface ApiResponse<T> {
  data: T
  message?: string
  status: number
}

export interface User {
  id: number
  name: string
  email: string
  role: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
}
