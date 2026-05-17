import { Pressable, Text } from 'react-native'
import { theme } from '@/lib/theme'

interface Props {
  label: string
  active: boolean
  onPress: () => void
}

export function CategoryPill({ label, active, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: active ? theme.colors.secondary : theme.colors.surfaceAlt,
        borderWidth: active ? 0 : 1,
        borderColor: theme.colors.border,
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 999,
        opacity: pressed ? 0.85 : 1,
        marginRight: 8,
      })}
    >
      <Text
        style={{
          color: active ? theme.colors.text.inverse : theme.colors.text.secondary,
          fontFamily: theme.fonts.display,
          fontSize: 14,
          fontWeight: '500',
        }}
      >
        {label}
      </Text>
    </Pressable>
  )
}
