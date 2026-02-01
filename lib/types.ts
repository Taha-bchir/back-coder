// API Response Types matching backend models

export type UserRole = 'STUDENT' | 'COMPANY' | 'ADMIN'
export type UserStatus = 'ACTIVE' | 'PENDING'
export type OfferType = 'PFE' | 'SUMMER' | 'JOB'
export type ApplicationStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED'

export interface User {
    _id: string
    email: string
    role: UserRole
    status: UserStatus
    createdAt: string
}

export interface StudentProfile {
    _id: string
    userId: string
    fullName: string
    level?: string
    specialization?: string
    skills: string[]
    cvUrl?: string
    phone?: string
    linkedin?: string
    createdAt: string
    updatedAt: string
}

export interface CompanyProfile {
    _id: string
    userId: string
    name: string
    description?: string
    verified: boolean
    createdAt: string
    updatedAt: string
}

export interface ForumEdition {
    _id: string
    title: string
    year: number
    description?: string
    theme?: string
    coverImage?: string
    startDate: string
    endDate: string
    createdAt: string
}

export interface Offer {
    _id: string
    companyId: string
    company?: CompanyProfile
    forumEditionId?: string
    forumEdition?: ForumEdition
    type: OfferType
    title: string
    description: string
    isActive: boolean
    createdAt: string
    updatedAt: string
}

export interface Application {
    _id: string
    offerId: string
    offer?: Offer
    studentId: string
    studentSnapshot: StudentProfile
    status: ApplicationStatus
    createdAt: string
    updatedAt: string
}

export interface ApiResponse<T> {
    success: boolean
    data?: T
    error?: string
    message?: string
}

export interface PaginatedResponse<T> {
    success: boolean
    data: T[]
    pagination: {
        page: number
        limit: number
        total: number
        pages: number
    }
}

export interface LoginCredentials {
    email: string
    password: string
}

export interface RegisterData {
    email: string
    password: string
    role: UserRole
    companyName?: string
    companyDescription?: string
}

export interface UpdateStudentProfileData {
    fullName?: string
    level?: string
    specialization?: string
    skills?: string[]
    cvUrl?: string
    phone?: string
    linkedin?: string
}

export interface CreateOfferData {
    type: OfferType
    title: string
    description: string
    forumEditionId?: string
}

export interface UpdateOfferData extends Partial<CreateOfferData> {
    isActive?: boolean
}

export interface ApplyToOfferData {
    offerId: string
}

export interface UpdateApplicationStatusData {
    applicationId: string
    status: ApplicationStatus
}

export interface AdminStatsResponse {
    totalUsers: number
    totalStudents: number
    totalCompanies: number
    totalOffers: number
    totalApplications: number
    pendingCompanies: number
    activeOffers: number
}
