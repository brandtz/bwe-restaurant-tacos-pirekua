import { useEffect, useRef } from 'react'
import { View, Text, ScrollView, Animated, Easing } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams, useRouter, Stack } from 'expo-router'
import { Check, Clock, Phone } from 'lucide-react-native'
import Svg, { Path } from 'react-native-svg'
import { theme } from '@/lib/theme'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useOrder } from '@/services/api'
import { restaurantConfig } from '@/config/restaurant.config'
import { formatCurrency } from '@/lib/formatCurrency'

const STATUS_STEPS = ['confirmed', 'preparing', 'ready'] as const
type Step = (typeof STATUS_STEPS)[number]

function stepIndex(status: string): number {
  switch (status) {
    case 'pending':
      return 0
    case 'confirmed':
      return 0
    case 'preparing':
      return 1
    case 'ready':
      return 2
    case 'completed':
      return 2
    default:
      return 0
  }
}

function Butterfly({ delay, color }: { delay: number; color: string }) {
  const ty = useRef(new Animated.Value(0)).current
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(ty, {
          toValue: -10,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(ty, {
          toValue: 0,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start()
  }, [delay, ty])
  return (
    <Animated.View style={{ transform: [{ translateY: ty }] }}>
      <Svg width={40} height={32} viewBox="0 0 40 32">
        <Path
          d="M20 16 C 4 4, 4 28, 20 18 C 36 28, 36 4, 20 16 Z"
          fill={color}
          opacity={0.9}
        />
        <Path d="M20 6 L20 26" stroke={theme.colors.text.primary} strokeWidth="1.5" />
      </Svg>
    </Animated.View>
  )
}

export default function OrderScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>()
  const router = useRouter()
  const { data: order, isLoading } = useOrder(orderId)
  const idx = stepIndex(order?.status ?? 'pending')

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }} edges={['bottom']}>
      <Stack.Screen options={{ title: 'Order' }} />
      <ScrollView contentContainerStyle={{ padding: 0 }}>
        {/* Celebration header */}
        <View
          style={{
            backgroundColor: theme.colors.primary,
            paddingTop: 16,
            paddingBottom: 28,
            paddingHorizontal: 20,
            alignItems: 'center',
          }}
        >
          <View
            style={{
              width: 72,
              height: 72,
              borderRadius: 999,
              backgroundColor: theme.colors.accent,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12,
            }}
          >
            <Check size={36} color={theme.colors.text.inverse} />
          </View>
          <Text
            style={{
              fontFamily: theme.fonts.display,
              fontWeight: '700',
              fontSize: 28,
              color: theme.colors.text.inverse,
            }}
          >
            Order Placed!
          </Text>
          <Text
            style={{
              fontFamily: theme.fonts.body,
              color: theme.colors.text.inverse,
              opacity: 0.95,
              marginTop: 4,
            }}
          >
            #{(orderId ?? '').slice(0, 8).toUpperCase()}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              gap: 14,
              marginTop: 14,
              opacity: restaurantConfig.theme.decorative.useButterflyAccents ? 1 : 0,
            }}
          >
            <Butterfly delay={0} color={theme.colors.secondary} />
            <Butterfly delay={200} color={theme.colors.accent} />
            <Butterfly delay={400} color={theme.colors.surfaceAlt} />
          </View>
        </View>

        <View style={{ padding: 16 }}>
          {/* Status tracker */}
          <Card>
            <Text
              style={{
                fontFamily: theme.fonts.display,
                fontWeight: '700',
                fontSize: 16,
                color: theme.colors.text.primary,
                marginBottom: 12,
              }}
            >
              Status
            </Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              {STATUS_STEPS.map((s, i) => (
                <View key={s} style={{ alignItems: 'center', flex: 1 }}>
                  <View
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 999,
                      backgroundColor:
                        i < idx
                          ? theme.colors.accent
                          : i === idx
                            ? theme.colors.secondary
                            : theme.colors.surfaceAlt,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {i < idx ? <Check size={14} color={theme.colors.text.inverse} /> : null}
                  </View>
                  <Text
                    style={{
                      fontFamily: theme.fonts.body,
                      fontSize: 12,
                      marginTop: 6,
                      color: i <= idx ? theme.colors.text.primary : theme.colors.text.muted,
                      textTransform: 'capitalize',
                    }}
                  >
                    {labelFor(s)}
                  </Text>
                </View>
              ))}
            </View>
          </Card>

          <Card variant="featured" style={{ marginTop: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Clock size={20} color={theme.colors.primary} />
              <Text
                style={{
                  fontFamily: theme.fonts.body,
                  fontWeight: '600',
                  fontSize: 14,
                  marginLeft: 8,
                  color: theme.colors.text.primary,
                }}
              >
                {restaurantConfig.ordering.pickupInstructions}
              </Text>
            </View>
            {restaurantConfig.location.phone ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
                <Phone size={16} color={theme.colors.text.secondary} />
                <Text
                  style={{
                    fontFamily: theme.fonts.body,
                    fontSize: 13,
                    marginLeft: 6,
                    color: theme.colors.text.secondary,
                  }}
                >
                  {restaurantConfig.location.phone}
                </Text>
              </View>
            ) : null}
          </Card>

          {/* Order summary */}
          {order && (
            <Card style={{ marginTop: 12 }}>
              <Text
                style={{
                  fontFamily: theme.fonts.display,
                  fontWeight: '700',
                  fontSize: 16,
                  marginBottom: 8,
                  color: theme.colors.text.primary,
                }}
              >
                Order
              </Text>
              {order.items.map((it) => (
                <View
                  key={it.id}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    paddingVertical: 6,
                  }}
                >
                  <View style={{ flex: 1, paddingRight: 8 }}>
                    <Text
                      style={{
                        fontFamily: theme.fonts.body,
                        color: theme.colors.text.primary,
                      }}
                    >
                      {it.quantity}× {it.nameSnapshot}
                    </Text>
                    {it.modifiers.length > 0 && (
                      <Text
                        style={{
                          fontFamily: theme.fonts.body,
                          fontSize: 12,
                          color: theme.colors.text.muted,
                        }}
                      >
                        {it.modifiers.map((m) => m.nameSnapshot).join(' • ')}
                      </Text>
                    )}
                  </View>
                  <Text
                    style={{
                      fontFamily: theme.fonts.body,
                      color: theme.colors.text.primary,
                    }}
                  >
                    {formatCurrency(it.unitPriceCents * it.quantity)}
                  </Text>
                </View>
              ))}
              <View
                style={{
                  marginTop: 12,
                  borderTopWidth: 1,
                  borderTopColor: theme.colors.border,
                  paddingTop: 12,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
              >
                <Text style={{ fontFamily: theme.fonts.body, fontWeight: '700' }}>Total</Text>
                <Text style={{ fontFamily: theme.fonts.body, fontWeight: '700' }}>
                  {formatCurrency(order.totalCents)}
                </Text>
              </View>
            </Card>
          )}

          {isLoading && (
            <Text
              style={{
                marginTop: 16,
                textAlign: 'center',
                color: theme.colors.text.muted,
              }}
            >
              Refreshing order…
            </Text>
          )}

          <View style={{ marginTop: 16 }}>
            <Button label="Order Again" variant="secondary" onPress={() => router.replace('/')} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

function labelFor(step: Step): string {
  switch (step) {
    case 'confirmed':
      return 'Received'
    case 'preparing':
      return 'Preparing'
    case 'ready':
      return 'Ready'
  }
}
