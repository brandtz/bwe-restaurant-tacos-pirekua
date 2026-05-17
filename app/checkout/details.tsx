import { useState } from 'react'
import { View, Text, ScrollView, ActivityIndicator } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, Stack } from 'expo-router'
import { Clock } from 'lucide-react-native'
import { theme } from '@/lib/theme'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useCartStore } from '@/stores/cartStore'
import { useCreateOrder } from '@/services/api'
import { restaurantConfig } from '@/config/restaurant.config'
import { formatPickupWindow } from '@/lib/formatTime'

export default function CheckoutDetailsScreen() {
  const router = useRouter()
  const { lines, subtotalCents, clear } = useCartStore()
  const createOrder = useCreateOrder()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')

  const subtotal = subtotalCents()

  const onPlace = async () => {
    if (!name.trim() || !phone.trim()) return
    try {
      const result = await createOrder.mutateAsync({
        customerName: name.trim(),
        customerPhone: phone.trim(),
        customerEmail: email.trim() || undefined,
        notes: notes.trim() || undefined,
        items: lines.map((l) => ({
          menuItemId: l.item.id,
          quantity: l.quantity,
          modifierIds: l.modifiers.map((m) => m.id),
          notes: l.notes,
        })),
      })
      clear()
      // Skip Stripe sheet if no PaymentIntent (demo/no-Stripe path).
      const path = result.payment
        ? `/checkout/payment?orderId=${result.orderId}&clientSecret=${encodeURIComponent(result.payment.clientSecret)}`
        : `/order/${result.orderId}`
      router.replace(path as never)
    } catch (err) {
      // Surfaced inline below.
      console.warn('Order create failed', err)
    }
  }

  const canPlace = name.trim().length > 0 && phone.trim().length >= 7

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }} edges={['bottom']}>
      <Stack.Screen options={{ title: 'Pickup Details' }} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text
          style={{
            fontFamily: theme.fonts.display,
            fontWeight: '700',
            fontSize: 22,
            color: theme.colors.text.primary,
            marginBottom: 12,
          }}
        >
          Pickup Details
        </Text>

        <Card variant="featured" style={{ marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Clock color={theme.colors.primary} size={24} />
            <View style={{ marginLeft: 12 }}>
              <Text
                style={{
                  fontFamily: theme.fonts.body,
                  fontWeight: '600',
                  fontSize: 15,
                  color: theme.colors.text.primary,
                }}
              >
                {formatPickupWindow(restaurantConfig.ordering.minLeadTimeMinutes)}
              </Text>
              <Text
                style={{
                  fontFamily: theme.fonts.body,
                  fontSize: 13,
                  color: theme.colors.text.secondary,
                  marginTop: 2,
                }}
              >
                {restaurantConfig.ordering.pickupInstructions}
              </Text>
            </View>
          </View>
        </Card>

        <Input
          label="Name"
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          autoCapitalize="words"
        />
        <Input
          label="Phone"
          value={phone}
          onChangeText={setPhone}
          placeholder="(555) 555-5555"
          keyboardType="phone-pad"
        />
        <Input
          label="Email (optional)"
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Input
          label="Special instructions (optional)"
          value={notes}
          onChangeText={setNotes}
          placeholder="Allergies, prep notes…"
          multiline
          numberOfLines={3}
          style={{ minHeight: 80, textAlignVertical: 'top' }}
        />

        {createOrder.isError && (
          <Text
            style={{
              color: theme.colors.error,
              fontFamily: theme.fonts.body,
              marginBottom: 8,
            }}
          >
            Couldn't place the order. Please try again.
          </Text>
        )}
      </ScrollView>

      <View style={{ padding: 16 }}>
        <Button
          label={createOrder.isPending ? 'Placing…' : 'Continue to Payment'}
          loading={createOrder.isPending}
          disabled={!canPlace || subtotal === 0}
          onPress={onPlace}
        />
      </View>
    </SafeAreaView>
  )
}
