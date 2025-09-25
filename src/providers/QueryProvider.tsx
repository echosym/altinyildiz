'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'

export function QueryProvider({ children }: { children: React.ReactNode }) {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        // 5 dakika cache
                        staleTime: 5 * 60 * 1000,
                        // 10 dakika garbage collection
                        gcTime: 10 * 60 * 1000,
                        // Retry 3 kez
                        retry: 3,
                        // Background refetch
                        refetchOnWindowFocus: false,
                        // Network error'da retry
                        retryOnMount: true,
                    },
                    mutations: {
                        // Mutation retry
                        retry: 1,
                    },
                },
            })
    )

    return (
        <QueryClientProvider client={queryClient}>
            {children}
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
    )
}
