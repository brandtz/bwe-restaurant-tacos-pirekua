import { useState } from 'react'
import { View, Text, TextInput, type TextInputProps } from 'react-native'
import { theme } from '@/lib/theme'

interface Props extends TextInputProps {
  label?: string
  error?: string
}

export function Input({ label, error, style, ...rest }: Props) {
  const [focused, setFocused] = useState(false)
  return (
    <View style={{ marginBottom: 12 }}>
      {label && (
        <Text
          style={{
            color: theme.colors.text.secondary,
            fontFamily: theme.fonts.body,
            fontWeight: '500',
            fontSize: 13,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
            marginBottom: 6,
          }}
        >
          {label}
        </Text>
      )}
      <TextInput
        placeholderTextColor={theme.colors.text.muted}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          {
            backgroundColor: theme.colors.surface,
            borderWidth: 1.5,
            borderColor: error
              ? theme.colors.error
              : focused
                ? theme.colors.primary
                : theme.colors.border,
            borderRadius: 10,
            paddingHorizontal: 14,
            paddingVertical: 12,
            fontFamily: theme.fonts.body,
            color: theme.colors.text.primary,
            fontSize: 16,
          },
          style,
        ]}
        {...rest}
      />
      {error && (
        <Text
          style={{
            color: theme.colors.error,
            fontFamily: theme.fonts.body,
            fontSize: 13,
            marginTop: 4,
          }}
        >
          {error}
        </Text>
      )}
    </View>
  )
}
