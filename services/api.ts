import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { restaurantConfig } from '@/config/restaurant.config'
import type {
  ApiMenu,
  ApiOrder,
  ApiRestaurant,
  CreateOrderInput,
  CreateOrderResponse,
} from '@/types/api.types'

const BASE = restaurantConfig.apiBaseUrl.replace(/\/$/, '')
const SLUG = restaurantConfig.restaurantId

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  })
  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`API ${res.status} ${path}: ${body.slice(0, 200)}`)
  }
  return (await res.json()) as T
}

// ---------- React Query hooks ----------

export function useRestaurant() {
  return useQuery({
    queryKey: ['restaurant', SLUG],
    queryFn: () => api<ApiRestaurant>(`/restaurants/${SLUG}`),
    staleTime: 5 * 60 * 1000,
  })
}

export function useMenu() {
  return useQuery({
    queryKey: ['menu', SLUG],
    queryFn: () => api<ApiMenu>(`/restaurants/${SLUG}/menu`),
    staleTime: 60 * 1000,
  })
}

export function useOrder(orderId: string | null | undefined) {
  return useQuery({
    queryKey: ['order', SLUG, orderId],
    enabled: !!orderId,
    queryFn: () =>
      api<ApiOrder>(`/restaurants/${SLUG}/orders/${orderId}`),
    refetchInterval: (query) => {
      const data = query.state.data
      if (!data) return 30_000
      return ['completed', 'cancelled'].includes(data.status) ? false : 30_000
    },
  })
}

export function useCreateOrder() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (input: CreateOrderInput) =>
      api<CreateOrderResponse>(`/restaurants/${SLUG}/orders`, {
        method: 'POST',
        body: JSON.stringify(input),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['order', SLUG] })
    },
  })
}
