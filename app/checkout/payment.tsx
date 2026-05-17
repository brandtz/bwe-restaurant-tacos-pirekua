import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams, useRouter, Stack } from 'expo-router'
import { theme } from '@/lib/theme'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

/**
 * Payment screen scaffold. Real Stripe PaymentSheet wiring goes here once
 * @stripe/stripe-react-native is initialized in _layout with the publishable
 * key. For now: a placeholder that simulates payment success and moves to
 * the confirmation screen, so the demo flow runs end-to-end.
 */
export default function PaymentScreen() {
  const router = useRouter()
  const { orderId, clientSecret } = useLocalSearchParams<{
    orderId: string
    clientSecret: string
  }>()

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }} edges={['bottom']}>
      <Stack.Screen options={{ title: 'Payment' }} />
      <View style={{ flex: 1, padding: 16, justifyContent: 'space-between' }}>
        <View>
          <Card variant="featured">
            <Text
              style={{
                fontFamily: theme.fonts.body,
                fontWeight: '600',
                fontSize: 15,
                color: theme.colors.text.primary,
              }}
            >
              Secure checkout by Stripe
            </Text>
            <Text
              style={{
                fontFamily: theme.fonts.body,
                fontSize: 13,
                color: theme.colors.text.secondary,
                marginTop: 6,
              }}
            >
              Apple Pay, Google Pay, and card. Your card details are never stored on our servers.
            </Text>
          </Card>

          {!clientSecret && (
            <Card style={{ marginTop: 12 }}>
              <Text
                style={{
                  fontFamily: theme.fonts.body,
                  color: theme.colors.warning,
                  fontWeight: '600',
                }}
              >
                Demo mode
              </Text>
              <Text
                style={{
                  fontFamily: theme.fonts.body,
                  color: theme.colors.text.secondary,
                  marginTop: 6,
                }}
              >
                Stripe Connect onboarding isn't complete for this restaurant yet, so we'll skip the
                payment sheet. The order will still be created for tracking.
              </Text>
            </Card>
          )}
        </View>

        <Button
          label={clientSecret ? 'Pay with Stripe' : 'Continue (demo)'}
          onPress={() => router.replace(`/order/${orderId}` as never)}
        />
      </View>
    </SafeAreaView>
  )
}
