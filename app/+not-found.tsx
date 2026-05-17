import { View, Text } from 'react-native'
import { Link, Stack } from 'expo-router'
import { theme } from '@/lib/theme'

export default function NotFoundScreen() {
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        backgroundColor: theme.colors.background,
      }}
    >
      <Stack.Screen options={{ title: 'Oops' }} />
      <Text
        style={{
          fontFamily: theme.fonts.display,
          fontSize: 24,
          fontWeight: '700',
          color: theme.colors.text.primary,
        }}
      >
        Page not found
      </Text>
      <Link href="/" style={{ marginTop: 16 }}>
        <Text style={{ color: theme.colors.secondary, fontWeight: '600' }}>Go home</Text>
      </Link>
    </View>
  )
}
