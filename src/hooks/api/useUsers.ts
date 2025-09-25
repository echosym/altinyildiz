import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import type { User, UserRole, UserStatus } from '@prisma/client'

// API functions
const fetchUsers = async (): Promise<User[]> => {
    const response = await fetch('/api/admin/users')
    if (!response.ok) {
        throw new Error('Kullanıcılar yüklenemedi')
    }
    return response.json()
}

const fetchUser = async (id: string): Promise<User> => {
    const response = await fetch(`/api/admin/users/${id}`)
    if (!response.ok) {
        throw new Error('Kullanıcı yüklenemedi')
    }
    return response.json()
}

const createUser = async (userData: {
    email: string
    password: string
    fullName?: string
    role: UserRole
    phone?: string
}): Promise<User> => {
    const response = await fetch('/api/admin/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    })
    if (!response.ok) {
        throw new Error('Kullanıcı oluşturulamadı')
    }
    return response.json()
}

const updateUser = async ({ id, ...userData }: {
    id: string
    email?: string
    fullName?: string
    role?: UserRole
    status?: UserStatus
    phone?: string
}): Promise<User> => {
    const response = await fetch(`/api/admin/users/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    })
    if (!response.ok) {
        throw new Error('Kullanıcı güncellenemedi')
    }
    return response.json()
}

const deleteUser = async (id: string): Promise<void> => {
    const response = await fetch(`/api/admin/users/${id}`, {
        method: 'DELETE',
    })
    if (!response.ok) {
        throw new Error('Kullanıcı silinemedi')
    }
}

// Hooks
export function useUsers() {
    return useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
    })
}

export function useUser(id: string) {
    return useQuery({
        queryKey: ['users', id],
        queryFn: () => fetchUser(id),
        enabled: !!id,
    })
}

export function useCreateUser() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: createUser,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] })
        },
    })
}

export function useUpdateUser() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: updateUser,
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['users'] })
            queryClient.invalidateQueries({ queryKey: ['users', data.id] })
        },
    })
}

export function useDeleteUser() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: deleteUser,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] })
        },
    })
}
