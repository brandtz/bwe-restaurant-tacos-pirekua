// API DTOs — these match the shapes returned by bwe-restaurant-platform.

export interface ApiModifier {
  id: string
  name: string
  priceDeltaCents: number
  isAvailable: boolean
}

export interface ApiModifierGroup {
  id: string
  name: string
  minSelections: number
  maxSelections: number
  isRequired: boolean
  modifiers: ApiModifier[]
}

export interface ApiMenuItem {
  id: string
  name: string
  description: string | null
  priceCents: number
  imageUrl: string | null
  isAvailable: boolean
  modifierGroups: ApiModifierGroup[]
}

export interface ApiMenuCategory {
  id: string
  name: string
  displayOrder: number
  items: ApiMenuItem[]
}

export interface ApiMenu {
  categories: ApiMenuCategory[]
}

export interface ApiRestaurant {
  id: string
  slug: string
  name: string
  timezone: string
  config: Record<string, unknown>
}

export interface CreateOrderItemInput {
  menuItemId: string
  quantity: number
  modifierIds: string[]
  notes?: string
}

export interface CreateOrderInput {
  customerName: string
  customerPhone: string
  customerEmail?: string
  notes?: string
  pickupAt?: string
  items: CreateOrderItemInput[]
}

export interface CreateOrderResponse {
  orderId: string
  subtotalCents: number
  taxCents: number
  totalCents: number
  payment: { clientSecret: string; paymentIntentId: string } | null
}

export interface ApiOrder {
  id: string
  restaurantId: string
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled' | 'clover_sync_failed'
  customerName: string
  customerPhone: string
  customerEmail: string | null
  subtotalCents: number
  taxCents: number
  totalCents: number
  notes: string | null
  pickupAt: string | null
  placedAt: string
  readyAt: string | null
  cloverOrderId: string | null
  items: Array<{
    id: string
    nameSnapshot: string
    quantity: number
    unitPriceCents: number
    modifiers: Array<{ id: string; nameSnapshot: string; priceDeltaCents: number }>
  }>
}
