import { View, Text, ScrollView, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter, Stack } from 'expo-router'
import { Trash2, Minus, Plus } from 'lucide-react-native'
import { theme } from '@/lib/theme'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useCartStore, type CartLine } from '@/stores/cartStore'
import { restaurantConfig } from '@/config/restaurant.config'
import { formatCurrency } from '@/lib/formatCurrency'

function lineCents(line: CartLine) {
  const mods = line.modifiers.reduce((acc, m) => acc + m.priceDeltaCents, 0)
  return (line.item.priceCents + mods) * line.quantity
}

export default function CartScreen() {
  const router = useRouter()
  const { lines, updateLineQty, removeLine, subtotalCents } = useCartStore()
  const subtotal = subtotalCents()

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }} edges={['bottom']}>
      <Stack.Screen options={{ title: 'Your Order' }} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text
          style={{
            fontFamily: theme.fonts.display,
            fontWeight: '700',
            fontSize: 24,
            color: theme.colors.text.primary,
          }}
        >
          Your Order
        </Text>
        <Text
          style={{
            fontFamily: theme.fonts.body,
            color: theme.colors.text.secondary,
            marginTop: 4,
            marginBottom: 16,
          }}
        >
          {restaurantConfig.name} • Pickup
        </Text>

        {lines.length === 0 && (
          <Card>
            <Text
              style={{
                fontFamily: theme.fonts.body,
                color: theme.colors.text.primary,
                fontWeight: '600',
              }}
            >
              Your cart is empty
            </Text>
            <Text
              style={{
                fontFamily: theme.fonts.body,
                color: theme.colors.text.secondary,
                marginTop: 6,
              }}
            >
              Add something delicious from the menu.
            </Text>
            <View style={{ marginTop: 16 }}>
              <Button label="Back to Menu" onPress={() => router.replace('/')} />
            </View>
          </Card>
        )}

        {lines.map((line) => (
          <Card key={line.lineId} style={{ marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text
                  style={{
                    fontFamily: theme.fonts.body,
                    fontWeight: '600',
                    fontSize: 16,
                    color: theme.colors.text.primary,
                  }}
                >
                  {line.item.name}
                </Text>
                {line.modifiers.length > 0 && (
                  <Text
                    style={{
                      fontFamily: theme.fonts.body,
                      fontSize: 12,
                      color: theme.colors.text.muted,
                      marginTop: 4,
                    }}
                  >
                    {line.modifiers.map((m) => m.name).join(' • ')}
                  </Text>
                )}
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                  <Pressable
                    onPress={() => updateLineQty(line.lineId, line.quantity - 1)}
                    style={{ padding: 6 }}
                  >
                    <Minus size={18} color={theme.colors.text.primary} />
                  </Pressable>
                  <Text
                    style={{
                      fontFamily: theme.fonts.body,
                      fontWeight: '600',
                      minWidth: 22,
                      textAlign: 'center',
                    }}
                  >
                    {line.quantity}
                  </Text>
                  <Pressable
                    onPress={() => updateLineQty(line.lineId, line.quantity + 1)}
                    style={{ padding: 6 }}
                  >
                    <Plus size={18} color={theme.colors.text.primary} />
                  </Pressable>
                  <Pressable onPress={() => removeLine(line.lineId)} style={{ padding: 6, marginLeft: 8 }}>
                    <Trash2 size={18} color={theme.colors.error} />
                  </Pressable>
                </View>
              </View>
              <Text
                style={{
                  fontFamily: theme.fonts.body,
                  fontWeight: '600',
                  fontSize: 16,
                  color: theme.colors.text.primary,
                }}
              >
                {formatCurrency(lineCents(line))}
              </Text>
            </View>
          </Card>
        ))}

        {lines.length > 0 && (
          <Card variant="alt" style={{ marginTop: 12 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontFamily: theme.fonts.body, color: theme.colors.text.secondary }}>
                Subtotal
              </Text>
              <Text style={{ fontFamily: theme.fonts.body, color: theme.colors.text.primary }}>
                {formatCurrency(subtotal)}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginTop: 12,
                borderTopWidth: 1,
                borderTopColor: theme.colors.border,
                paddingTop: 12,
              }}
            >
              <Text
                style={{
                  fontFamily: theme.fonts.body,
                  fontWeight: '700',
                  fontSize: 16,
                  color: theme.colors.text.primary,
                }}
              >
                Estimated Total
              </Text>
              <Text
                style={{
                  fontFamily: theme.fonts.body,
                  fontWeight: '700',
                  fontSize: 18,
                  color: theme.colors.text.primary,
                }}
              >
                {formatCurrency(subtotal)}
              </Text>
            </View>
          </Card>
        )}
      </ScrollView>

      {lines.length > 0 && (
        <View style={{ padding: 16 }}>
          <Button
            label="Checkout"
            rightAccessory={formatCurrency(subtotal)}
            onPress={() => router.push('/checkout/details')}
          />
        </View>
      )}
    </SafeAreaView>
  )
}
