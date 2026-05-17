import { Pressable, Text, ActivityIndicator, View } from 'react-native'
import { theme } from '@/lib/theme'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive'

interface Props {
  label: string
  onPress?: () => void
  variant?: ButtonVariant
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
  rightAccessory?: string // optional price suffix, e.g. "$24.50"
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  fullWidth = true,
  rightAccessory,
}: Props) {
  const palette = paletteFor(variant)
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => ({
        opacity: disabled ? 0.5 : pressed ? 0.92 : 1,
        transform: [{ scale: pressed ? 0.97 : 1 }],
        backgroundColor: palette.bg,
        borderColor: palette.border,
        borderWidth: palette.borderWidth,
        height: 52,
        borderRadius: 999,
        paddingHorizontal: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: fullWidth ? '100%' : undefined,
        shadowColor: palette.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: variant === 'primary' ? 0.3 : 0,
        shadowRadius: 8,
      })}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {loading ? (
        <ActivityIndicator color={palette.fg} />
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Text
            style={{
              color: palette.fg,
              fontFamily: theme.fonts.body,
              fontWeight: '600',
              fontSize: 16,
            }}
          >
            {label}
          </Text>
          {rightAccessory && (
            <Text
              style={{
                color: palette.fg,
                fontFamily: theme.fonts.body,
                fontWeight: '600',
                fontSize: 16,
                opacity: 0.9,
              }}
            >
              • {rightAccessory}
            </Text>
          )}
        </View>
      )}
    </Pressable>
  )
}

function paletteFor(variant: ButtonVariant) {
  switch (variant) {
    case 'primary':
      return {
        bg: theme.colors.secondary,
        fg: theme.colors.text.inverse,
        border: 'transparent',
        borderWidth: 0,
        shadow: theme.colors.secondary,
      }
    case 'secondary':
      return {
        bg: 'transparent',
        fg: theme.colors.secondary,
        border: theme.colors.secondary,
        borderWidth: 2,
        shadow: 'transparent',
      }
    case 'ghost':
      return {
        bg: 'transparent',
        fg: theme.colors.text.secondary,
        border: 'transparent',
        borderWidth: 0,
        shadow: 'transparent',
      }
    case 'destructive':
      return {
        bg: theme.colors.error,
        fg: theme.colors.text.inverse,
        border: 'transparent',
        borderWidth: 0,
        shadow: theme.colors.error,
      }
  }
}
