import { useMemo, useState } from 'react'
import { View, Text, ScrollView, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useLocalSearchParams, useRouter, Stack } from 'expo-router'
import { Minus, Plus, Check } from 'lucide-react-native'
import { theme } from '@/lib/theme'
import { Button } from '@/components/ui/Button'
import { useMenu } from '@/services/api'
import { useCartStore } from '@/stores/cartStore'
import { formatCurrency, formatPriceDelta } from '@/lib/formatCurrency'

export default function ItemDetailScreen() {
  const { itemId } = useLocalSearchParams<{ itemId: string }>()
  const router = useRouter()
  const { data } = useMenu()
  const addLine = useCartStore((s) => s.addLine)

  const item = useMemo(() => {
    if (!data) return null
    for (const c of data.categories) {
      const found = c.items.find((i) => i.id === itemId)
      if (found) return found
    }
    return null
  }, [data, itemId])

  const [qty, setQty] = useState(1)
  const [selectedByGroup, setSelectedByGroup] = useState<Record<string, string[]>>({})

  const dynamicCents = useMemo(() => {
    if (!item) return 0
    let cents = item.priceCents
    for (const group of item.modifierGroups) {
      const ids = selectedByGroup[group.id] ?? []
      for (const mod of group.modifiers) {
        if (ids.includes(mod.id)) cents += mod.priceDeltaCents
      }
    }
    return cents * qty
  }, [item, selectedByGroup, qty])

  if (!item) {
    return (
      <SafeAreaView style={{ flex: 1, padding: 20, backgroundColor: theme.colors.background }}>
        <Stack.Screen options={{ title: 'Item' }} />
        <Text style={{ color: theme.colors.text.secondary }}>Item not found</Text>
      </SafeAreaView>
    )
  }

  const toggleSelection = (groupId: string, modId: string, max: number) => {
    setSelectedByGroup((prev) => {
      const current = prev[groupId] ?? []
      const isOn = current.includes(modId)
      if (isOn) {
        return { ...prev, [groupId]: current.filter((id) => id !== modId) }
      }
      if (max === 1) return { ...prev, [groupId]: [modId] }
      if (current.length >= max) return prev
      return { ...prev, [groupId]: [...current, modId] }
    })
  }

  const canAdd = item.modifierGroups.every((g) => {
    const count = (selectedByGroup[g.id] ?? []).length
    return count >= g.minSelections
  })

  const handleAdd = () => {
    const selectedMods = item.modifierGroups.flatMap((g) => {
      const ids = selectedByGroup[g.id] ?? []
      return g.modifiers.filter((m) => ids.includes(m.id))
    })
    addLine({ item, quantity: qty, modifiers: selectedMods })
    router.back()
  }

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.colors.background }}
      edges={['bottom']}
    >
      <Stack.Screen options={{ title: item.name }} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, paddingBottom: 32 }}>
        <View
          style={{
            backgroundColor: theme.colors.primary,
            borderRadius: theme.radius.lg,
            paddingVertical: 32,
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 48 }}>🌮</Text>
        </View>

        <Text
          style={{
            fontFamily: theme.fonts.display,
            fontWeight: '700',
            fontSize: 24,
            color: theme.colors.text.primary,
          }}
        >
          {item.name}
        </Text>
        <Text
          style={{
            fontFamily: theme.fonts.body,
            fontWeight: '600',
            fontSize: 18,
            color: theme.colors.secondary,
            marginTop: 4,
          }}
        >
          {formatCurrency(item.priceCents)}
        </Text>
        {item.description && (
          <Text
            style={{
              fontFamily: theme.fonts.body,
              fontSize: 14,
              color: theme.colors.text.secondary,
              marginTop: 12,
              lineHeight: 20,
            }}
          >
            {item.description}
          </Text>
        )}

        {item.modifierGroups.map((group) => (
          <View key={group.id} style={{ marginTop: 24 }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Text
                style={{
                  fontFamily: theme.fonts.body,
                  fontWeight: '600',
                  fontSize: 13,
                  textTransform: 'uppercase',
                  letterSpacing: 0.6,
                  color: theme.colors.text.secondary,
                }}
              >
                {group.name}
              </Text>
              {group.isRequired && (
                <View
                  style={{
                    backgroundColor: theme.colors.secondary,
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    borderRadius: 999,
                  }}
                >
                  <Text
                    style={{
                      color: theme.colors.text.inverse,
                      fontSize: 11,
                      fontWeight: '600',
                    }}
                  >
                    Required
                  </Text>
                </View>
              )}
            </View>
            <View style={{ marginTop: 10 }}>
              {group.modifiers.map((mod) => {
                const selected = (selectedByGroup[group.id] ?? []).includes(mod.id)
                return (
                  <Pressable
                    key={mod.id}
                    onPress={() => toggleSelection(group.id, mod.id, group.maxSelections)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingVertical: 12,
                      paddingHorizontal: 12,
                      borderLeftWidth: 3,
                      borderLeftColor: selected ? theme.colors.accent : 'transparent',
                      backgroundColor: selected ? theme.colors.surfaceAlt : 'transparent',
                      borderRadius: 8,
                      marginBottom: 4,
                    }}
                  >
                    <View
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: group.maxSelections === 1 ? 999 : 4,
                        borderWidth: 2,
                        borderColor: selected ? theme.colors.accent : theme.colors.border,
                        backgroundColor: selected ? theme.colors.accent : 'transparent',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: 12,
                      }}
                    >
                      {selected && <Check size={14} color={theme.colors.text.inverse} />}
                    </View>
                    <Text
                      style={{
                        flex: 1,
                        fontFamily: theme.fonts.body,
                        fontSize: 15,
                        color: theme.colors.text.primary,
                      }}
                    >
                      {mod.name}
                    </Text>
                    {mod.priceDeltaCents !== 0 && (
                      <Text
                        style={{
                          fontFamily: theme.fonts.body,
                          fontSize: 14,
                          color: theme.colors.text.muted,
                        }}
                      >
                        {formatPriceDelta(mod.priceDeltaCents)}
                      </Text>
                    )}
                  </Pressable>
                )
              })}
            </View>
          </View>
        ))}

        {/* Quantity */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 28,
            backgroundColor: theme.colors.surfaceAlt,
            borderRadius: 999,
            paddingVertical: 8,
            paddingHorizontal: 16,
            alignSelf: 'center',
          }}
        >
          <Pressable
            onPress={() => setQty((q) => Math.max(1, q - 1))}
            style={{ padding: 8 }}
          >
            <Minus size={20} color={theme.colors.text.primary} />
          </Pressable>
          <Text
            style={{
              fontFamily: theme.fonts.body,
              fontWeight: '600',
              fontSize: 18,
              minWidth: 36,
              textAlign: 'center',
              color: theme.colors.text.primary,
            }}
          >
            {qty}
          </Text>
          <Pressable onPress={() => setQty((q) => q + 1)} style={{ padding: 8 }}>
            <Plus size={20} color={theme.colors.text.primary} />
          </Pressable>
        </View>
      </ScrollView>

      <View style={{ padding: 16 }}>
        <Button
          label="Add to Order"
          rightAccessory={formatCurrency(dynamicCents)}
          disabled={!canAdd}
          onPress={handleAdd}
        />
      </View>
    </SafeAreaView>
  )
}
