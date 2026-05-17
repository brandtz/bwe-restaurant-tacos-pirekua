import { View, Text } from 'react-native'
import { theme } from '@/lib/theme'
import { formatCurrency } from '@/lib/formatCurrency'

export function PriceBadge({ cents }: { cents: number }) {
  return (
    <View
      style={{
        backgroundColor: theme.colors.secondary,
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 999,
      }}
    >
      <Text
        style={{
          color: theme.colors.text.inverse,
          fontFamily: theme.fonts.body,
          fontWeight: '700',
          fontSize: 14,
        }}
      >
        {formatCurrency(cents)}
      </Text>
    </View>
  )
}
