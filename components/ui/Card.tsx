import { View, type ViewProps, type ViewStyle } from 'react-native'
import { theme } from '@/lib/theme'

interface Props extends ViewProps {
  variant?: 'default' | 'featured' | 'alt'
  style?: ViewStyle
}

export function Card({ variant = 'default', style, children, ...rest }: Props) {
  const base: ViewStyle = {
    backgroundColor: variant === 'alt' ? theme.colors.surfaceAlt : theme.colors.surface,
    borderColor: theme.colors.border,
    borderWidth: variant === 'featured' ? 0 : 1,
    borderLeftWidth: variant === 'featured' ? 4 : 1,
    borderLeftColor: variant === 'featured' ? theme.colors.primary : theme.colors.border,
    borderRadius: theme.radius.md,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  }
  return (
    <View style={[base, style]} {...rest}>
      {children}
    </View>
  )
}
