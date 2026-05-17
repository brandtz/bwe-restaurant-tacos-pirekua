import '../global.css'
import { useEffect, useState } from 'react'
import { Stack, SplashScreen } from 'expo-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { StatusBar } from 'expo-status-bar'
import { Platform, View } from 'react-native'
import { theme } from '@/lib/theme'

SplashScreen.preventAutoHideAsync().catch(() => undefined)

export default function RootLayout() {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
      }),
  )

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => undefined)
  }, [])

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={client}>
          <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <StatusBar style="dark" />
            <Stack
              screenOptions={{
                headerStyle: { backgroundColor: theme.colors.primary },
                headerTintColor: theme.colors.text.inverse,
                headerTitleStyle: {
                  fontFamily: theme.fonts.display,
                  fontWeight: '700',
                  fontSize: Platform.select({ web: 22, default: 18 }),
                },
                contentStyle: { backgroundColor: theme.colors.background },
              }}
            />
          </View>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
