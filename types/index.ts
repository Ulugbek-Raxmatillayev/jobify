export type UserRole = 'user' | 'worker' | 'admin' | 'guest'

export type WorkerProfession = 'lawyer' | 'developer' | 'designer' | 'smm'

export type RequestStatus = 'pending' | 'accepted' | 'rejected' | 'completed'

export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  role: UserRole
  phone?: string
  createdAt: string
}

export interface Worker {
  id: number
  name: string
  profession: WorkerProfession
  specialization: string
  email: string
  rating: number
  reviews: number
  location: string
  experience: string
  verified: boolean
  status: 'approved' | 'pending' | 'rejected'
}

export interface JobRequest {
  id: number
  userId: number
  workerId?: number
  subject: string
  description: string
  category: string
  status: RequestStatus
  createdAt: string
}

export interface Video {
  id: number
  workerId: number
  title: string
  description: string
  category: string
  views: number
  uploadDate: string
}

