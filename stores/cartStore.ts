import { create } from 'zustand'
import type { ApiMenuItem, ApiModifier } from '@/types/api.types'

export interface CartLine {
  lineId: string // local-only uuid
  item: ApiMenuItem
  quantity: number
  modifiers: ApiModifier[]
  notes?: string
}

interface CartState {
  lines: CartLine[]
  addLine: (line: Omit<CartLine, 'lineId'>) => void
  updateLineQty: (lineId: string, qty: number) => void
  removeLine: (lineId: string) => void
  clear: () => void
  subtotalCents: () => number
  itemCount: () => number
}

function lineCents(line: { item: ApiMenuItem; modifiers: ApiModifier[]; quantity: number }): number {
  const mods = line.modifiers.reduce((acc, m) => acc + m.priceDeltaCents, 0)
  return (line.item.priceCents + mods) * line.quantity
}

function uuid(): string {
  // RFC4122 v4 (non-crypto, fine for client-side line IDs)
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export const useCartStore = create<CartState>((set, get) => ({
  lines: [],
  addLine: (line) =>
    set((s) => ({ lines: [...s.lines, { ...line, lineId: uuid() }] })),
  updateLineQty: (lineId, qty) =>
    set((s) => ({
      lines: s.lines
        .map((l) => (l.lineId === lineId ? { ...l, quantity: Math.max(0, qty) } : l))
        .filter((l) => l.quantity > 0),
    })),
  removeLine: (lineId) => set((s) => ({ lines: s.lines.filter((l) => l.lineId !== lineId) })),
  clear: () => set({ lines: [] }),
  subtotalCents: () => get().lines.reduce((acc, l) => acc + lineCents(l), 0),
  itemCount: () => get().lines.reduce((acc, l) => acc + l.quantity, 0),
}))
