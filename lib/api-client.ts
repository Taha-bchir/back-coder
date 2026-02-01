import type {
    ApiResponse,
    PaginatedResponse,
    LoginCredentials,
    RegisterData,
    User,
    StudentProfile,
    UpdateStudentProfileData,
    Offer,
    CreateOfferData,
    UpdateOfferData,
    Application,
    ApplyToOfferData,
    UpdateApplicationStatusData,
    CompanyProfile,
    ForumEdition,
    AdminStatsResponse,
} from './types'

class ApiClient {
    private baseUrl: string
    private token: string | null = null

    constructor() {
        // Call backend directly (backend has CORS for localhost:3001). Avoids rewrite/proxy returning HTML on failure.
        this.baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'
    }

    setToken(token: string) {
        this.token = token
    }

    clearToken() {
        this.token = null
    }

    private async request<T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<ApiResponse<T>> {
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            ...(options.headers as Record<string, string>),
        }

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`
        }

        try {
            const response = await fetch(`${this.baseUrl}${endpoint}`, {
                ...options,
                headers,
            })

            const text = await response.text()
            let data: Record<string, unknown> = {}
            try {
                data = text ? JSON.parse(text) : {}
            } catch {
                const isHtml = text.trimStart().toLowerCase().startsWith('<!doctype') || text.trimStart().startsWith('<html')
                const friendlyError = isHtml
                    ? 'Server returned an error page. Make sure the backend is running (cd back/forum && npm run dev on port 3000).'
                    : (text || `Server error (${response.status})`).slice(0, 200)
                return {
                    success: false,
                    error: response.ok ? 'Invalid response from server' : friendlyError,
                }
            }

            if (!response.ok) {
                const msg = (data?.error as string) || (data?.message as string) || (data?.details as string)
                return {
                    success: false,
                    error: msg || `Request failed (${response.status})`,
                }
            }

            return {
                success: true,
                data: (data?.data ?? data) as T,
            }
        } catch (error) {
            console.error('API request failed:', error)
            const message = error instanceof Error ? error.message : 'Network error'
            // "Failed to fetch" usually means backend is not running or CORS/URL issue
            const userMessage =
                message === 'Failed to fetch'
                    ? 'Cannot reach the server. Ensure the backend is running (cd back/forum && npm run dev) and accessible at ' +
                    this.baseUrl
                    : message
            return {
                success: false,
                error: userMessage,
            }
        }
    }

    // Authentication
    async register(data: RegisterData): Promise<ApiResponse<User>> {
        return this.request<User>('/api/auth/register', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    async login(credentials: LoginCredentials): Promise<ApiResponse<{ user: User; token: string }>> {
        return this.request<{ user: User; token: string }>('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
        })
    }

    async getMe(): Promise<ApiResponse<User>> {
        const response = await this.request<{ user: User }>('/api/auth/me')
        return {
            ...response,
            data: response.data?.user
        }
    }

    // Student Profile
    async getStudentProfile(): Promise<ApiResponse<StudentProfile>> {
        return this.request<StudentProfile>('/api/students/profile')
    }

    async updateStudentProfile(data: UpdateStudentProfileData): Promise<ApiResponse<StudentProfile>> {
        return this.request<StudentProfile>('/api/students/profile', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    // Offers
    async getOffers(params?: {
        type?: string
        forumEditionId?: string
        mine?: boolean
    }): Promise<ApiResponse<Offer[]>> {
        const queryParams = new URLSearchParams()
        if (params?.type) queryParams.append('type', params.type)
        if (params?.forumEditionId) queryParams.append('forumEditionId', params.forumEditionId)
        if (params?.mine) queryParams.append('mine', 'true')

        const query = queryParams.toString()
        const response = await this.request<{ offers: Offer[] }>(`/api/offers${query ? `?${query}` : ''}`)
        return {
            ...response,
            data: response.data?.offers
        }
    }

    async getOffer(id: string): Promise<ApiResponse<Offer>> {
        const response = await this.request<{ offer: Offer }>(`/api/offers/${id}`)
        return {
            ...response,
            data: response.data?.offer
        }
    }

    async createOffer(data: CreateOfferData): Promise<ApiResponse<Offer>> {
        return this.request<Offer>('/api/offers', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    async updateOffer(id: string, data: UpdateOfferData): Promise<ApiResponse<Offer>> {
        return this.request<Offer>(`/api/offers/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
        })
    }

    async deleteOffer(id: string): Promise<ApiResponse<void>> {
        return this.request<void>(`/api/offers/${id}`, {
            method: 'DELETE',
        })
    }

    // Applications
    async applyToOffer(data: ApplyToOfferData): Promise<ApiResponse<Application>> {
        return this.request<Application>('/api/applications', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    async getMyApplications(): Promise<ApiResponse<Application[]>> {
        const response = await this.request<{ applications: Application[] }>('/api/applications')
        return {
            ...response,
            data: response.data?.applications
        }
    }

    async updateApplicationStatus(data: UpdateApplicationStatusData): Promise<ApiResponse<Application>> {
        return this.request<Application>('/api/applications', {
            method: 'PATCH',
            body: JSON.stringify(data),
        })
    }

    // Forum Editions
    async getForumEditions(): Promise<ApiResponse<ForumEdition[]>> {
        return this.request<ForumEdition[]>('/api/forum-editions')
    }

    async getForumEdition(id: string): Promise<ApiResponse<ForumEdition>> {
        return this.request<ForumEdition>(`/api/forum-editions/${id}`)
    }

    async createForumEdition(data: Partial<ForumEdition>): Promise<ApiResponse<ForumEdition>> {
        return this.request<ForumEdition>('/api/forum-editions', {
            method: 'POST',
            body: JSON.stringify(data),
        })
    }

    async updateForumEdition(id: string, data: Partial<ForumEdition>): Promise<ApiResponse<ForumEdition>> {
        return this.request<ForumEdition>(`/api/forum-editions/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
        })
    }

    async deleteForumEdition(id: string): Promise<ApiResponse<void>> {
        return this.request<void>(`/api/forum-editions/${id}`, {
            method: 'DELETE',
        })
    }

    // Admin - Companies
    async getCompanies(status?: string): Promise<ApiResponse<CompanyProfile[]>> {
        const query = status ? `?status=${status}` : ''
        return this.request<CompanyProfile[]>(`/api/admin/companies${query}`)
    }

    async updateCompanyStatus(companyId: string, status: string): Promise<ApiResponse<CompanyProfile>> {
        return this.request<CompanyProfile>('/api/admin/companies', {
            method: 'PATCH',
            body: JSON.stringify({ companyId, status }),
        })
    }

    async updateCompany(companyId: string, data: Partial<CompanyProfile>): Promise<ApiResponse<CompanyProfile>> {
        return this.request<CompanyProfile>(`/api/admin/companies/${companyId}`, {
            method: 'PATCH',
            body: JSON.stringify(data),
        })
    }

    async deleteCompany(companyId: string): Promise<ApiResponse<void>> {
        return this.request<void>(`/api/admin/companies/${companyId}`, {
            method: 'DELETE',
        })
    }

    // Admin - Stats
    async getAdminStats(): Promise<ApiResponse<AdminStatsResponse>> {
        return this.request<AdminStatsResponse>('/api/admin/stats')
    }

    // Admin - Users
    async getUsers(): Promise<ApiResponse<User[]>> {
        return this.request<User[]>('/api/admin/users')
    }

    async deleteUser(userId: string): Promise<ApiResponse<void>> {
        return this.request<void>(`/api/admin/users/${userId}`, {
            method: 'DELETE',
        })
    }
}

// Export singleton instance
export const apiClient = new ApiClient()
