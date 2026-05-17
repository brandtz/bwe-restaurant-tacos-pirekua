import Svg, { Path, G } from 'react-native-svg'
import { View } from 'react-native'
import { theme } from '@/lib/theme'

/**
 * Folk-art papel picado divider. Used between menu sections as the spec's
 * "decorative element" rule allows one per screen.
 */
export function PapelPicado({
  color = theme.colors.secondary,
  height = 18,
}: {
  color?: string
  height?: number
}) {
  // A single repeating unit; CSS background-repeat does the rest on web,
  // and on native we lay out tiles via flex wrap.
  const tile = (
    <Svg width={36} height={height} viewBox="0 0 36 18">
      <G fill={color}>
        <Path d="M0 0 L36 0 L36 4 L0 4 Z" />
        <Path d="M4 4 L10 4 L7 10 Z" />
        <Path d="M14 4 L22 4 L18 12 Z" />
        <Path d="M26 4 L32 4 L29 10 Z" />
      </G>
    </Svg>
  )
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
      {Array.from({ length: 12 }).map((_, i) => (
        <View key={i}>{tile}</View>
      ))}
    </View>
  )
}
