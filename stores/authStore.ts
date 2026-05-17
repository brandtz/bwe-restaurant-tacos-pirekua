import { create } from 'zustand'

interface AuthState {
  token: string | null
  customerId: string | null
  customerName: string | null
  setSession: (params: { token: string; customerId: string; name?: string | null }) => void
  clear: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  customerId: null,
  customerName: null,
  setSession: ({ token, customerId, name }) =>
    set({ token, customerId, customerName: name ?? null }),
  clear: () => set({ token: null, customerId: null, customerName: null }),
}))
