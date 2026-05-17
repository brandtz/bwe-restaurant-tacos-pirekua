import { useEffect, useRef } from 'react'
import { Animated, View, Easing } from 'react-native'
import Svg, { Circle, Path, G } from 'react-native-svg'
import { theme } from '@/lib/theme'

export function SunLoader({ size = 56 }: { size?: number }) {
  const rot = useRef(new Animated.Value(0)).current
  useEffect(() => {
    Animated.loop(
      Animated.timing(rot, {
        toValue: 1,
        duration: 6000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start()
  }, [rot])
  const spin = rot.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] })
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={{ transform: [{ rotate: spin }] }}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          <G fill={theme.colors.primary}>
            {Array.from({ length: 12 }).map((_, i) => (
              <Path
                key={i}
                d="M50 5 L54 22 L46 22 Z"
                transform={`rotate(${i * 30} 50 50)`}
              />
            ))}
          </G>
          <Circle cx="50" cy="50" r="20" fill={theme.colors.secondary} />
          <Circle cx="44" cy="46" r="2" fill={theme.colors.text.primary} />
          <Circle cx="56" cy="46" r="2" fill={theme.colors.text.primary} />
          <Path
            d="M44 56 Q50 62 56 56"
            stroke={theme.colors.text.primary}
            strokeWidth="2"
            fill="none"
          />
        </Svg>
      </Animated.View>
    </View>
  )
}
