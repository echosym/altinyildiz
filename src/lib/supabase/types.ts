import type { Database } from '@/types/database'

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type Enums<T extends keyof Database['public']['Enums']> = Database['public']['Enums'][T]

// Profile types
export type Profile = Tables<'profiles'>
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update']

// Auth types
export interface AuthUser {
    id: string
    email: string
    user_metadata: {
        full_name?: string
        avatar_url?: string
    }
    app_metadata: Record<string, any>
    aud: string
    created_at: string
}

export interface AuthSession {
    access_token: string
    refresh_token: string
    expires_in: number
    expires_at: number
    token_type: string
    user: AuthUser
}
