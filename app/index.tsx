import { useMemo, useRef, useState } from 'react'
import { View, Text, ScrollView, Pressable, FlatList, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Link, useRouter } from 'expo-router'
import { ShoppingBag } from 'lucide-react-native'
import { restaurantConfig } from '@/config/restaurant.config'
import { theme } from '@/lib/theme'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { CategoryPill } from '@/components/ui/CategoryPill'
import { PriceBadge } from '@/components/ui/PriceBadge'
import { PapelPicado } from '@/components/ui/PapelPicado'
import { SunLoader } from '@/components/ui/SunLoader'
import { useMenu } from '@/services/api'
import { useCartStore } from '@/stores/cartStore'
import { formatCurrency } from '@/lib/formatCurrency'

export default function HomeScreen() {
  const router = useRouter()
  const { data, isLoading, error } = useMenu()
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null)
  const scrollRef = useRef<ScrollView>(null)
  const sectionPositions = useRef<Record<string, number>>({})

  const categories = data?.categories ?? []
  const itemCount = useCartStore((s) => s.itemCount())
  const subtotal = useCartStore((s) => s.subtotalCents())

  const currentCategoryId = activeCategoryId ?? categories[0]?.id ?? null

  const scrollToCategory = (catId: string) => {
    setActiveCategoryId(catId)
    const y = sectionPositions.current[catId]
    if (typeof y === 'number') {
      scrollRef.current?.scrollTo({ y: y - 8, animated: true })
    }
  }

  const cartFloater = useMemo(() => {
    if (itemCount === 0) return null
    return (
      <View
        style={{
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 16,
        }}
      >
        <Button
          label={`View Cart (${itemCount})`}
          rightAccessory={formatCurrency(subtotal)}
          onPress={() => router.push('/checkout')}
        />
      </View>
    )
  }, [itemCount, subtotal, router])

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }} edges={['top']}>
      {/* ---- Hero ---- */}
      <View
        style={{
          backgroundColor: theme.colors.primary,
          paddingHorizontal: 20,
          paddingTop: 16,
          paddingBottom: 28,
        }}
      >
        <Text
          style={{
            color: theme.colors.text.inverse,
            fontFamily: theme.fonts.display,
            fontWeight: '700',
            fontSize: 32,
          }}
        >
          {restaurantConfig.name}
        </Text>
        <Text
          style={{
            color: theme.colors.text.inverse,
            fontFamily: theme.fonts.display,
            fontStyle: 'italic',
            fontSize: 16,
            opacity: 0.95,
            marginTop: 4,
          }}
        >
          {restaurantConfig.tagline}
        </Text>
      </View>

      <PapelPicado />

      {/* ---- Category tabs ---- */}
      <View style={{ paddingVertical: 12 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {categories.map((c) => (
            <CategoryPill
              key={c.id}
              label={c.name}
              active={c.id === currentCategoryId}
              onPress={() => scrollToCategory(c.id)}
            />
          ))}
        </ScrollView>
      </View>

      {/* ---- Menu list ---- */}
      <ScrollView
        ref={scrollRef}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 120, paddingHorizontal: 16 }}
      >
        {isLoading && (
          <View style={{ alignItems: 'center', paddingVertical: 32 }}>
            <SunLoader />
            <Text style={{ marginTop: 12, color: theme.colors.text.muted }}>Loading menu…</Text>
          </View>
        )}

        {error && (
          <Card>
            <Text
              style={{
                color: theme.colors.error,
                fontFamily: theme.fonts.body,
                fontWeight: '600',
              }}
            >
              Couldn't load menu
            </Text>
            <Text
              style={{
                color: theme.colors.text.secondary,
                fontFamily: theme.fonts.body,
                marginTop: 6,
              }}
            >
              The kitchen is having trouble connecting. Please try again.
            </Text>
          </Card>
        )}

        {categories.map((cat) => (
          <View
            key={cat.id}
            onLayout={(e) => {
              sectionPositions.current[cat.id] = e.nativeEvent.layout.y
            }}
            style={{ marginTop: 16 }}
          >
            <Text
              style={{
                fontFamily: theme.fonts.display,
                fontWeight: '700',
                fontSize: 22,
                color: theme.colors.text.primary,
                marginBottom: 4,
              }}
            >
              {cat.name}
            </Text>
            <View style={{ marginBottom: 8 }}>
              <PapelPicado height={10} color={theme.colors.accent} />
            </View>
            <FlatList
              data={cat.items.filter((i) => i.isAvailable)}
              scrollEnabled={false}
              keyExtractor={(i) => i.id}
              ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => router.push(`/menu/item/${item.id}`)}
                  style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}
                >
                  <Card>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <View style={{ flex: 1, paddingRight: 12 }}>
                        <Text
                          style={{
                            fontFamily: theme.fonts.body,
                            fontWeight: '600',
                            fontSize: 16,
                            color: theme.colors.text.primary,
                          }}
                        >
                          {item.name}
                        </Text>
                        {item.description ? (
                          <Text
                            numberOfLines={2}
                            style={{
                              fontFamily: theme.fonts.body,
                              fontSize: 13,
                              color: theme.colors.text.secondary,
                              marginTop: 4,
                            }}
                          >
                            {item.description}
                          </Text>
                        ) : null}
                        {item.modifierGroups.length > 0 && (
                          <Text
                            style={{
                              fontFamily: theme.fonts.body,
                              fontSize: 12,
                              color: theme.colors.text.muted,
                              marginTop: 6,
                            }}
                          >
                            Customize
                          </Text>
                        )}
                      </View>
                      {item.imageUrl ? (
                        <Image
                          source={{ uri: item.imageUrl }}
                          style={{ width: 72, height: 72, borderRadius: 10, marginRight: 10 }}
                        />
                      ) : null}
                      <PriceBadge cents={item.priceCents} />
                    </View>
                  </Card>
                </Pressable>
              )}
            />
          </View>
        ))}

        {!isLoading && categories.length === 0 && !error && (
          <Card>
            <Text
              style={{
                fontFamily: theme.fonts.body,
                color: theme.colors.text.primary,
                fontWeight: '600',
              }}
            >
              Menu is empty
            </Text>
            <Text
              style={{
                fontFamily: theme.fonts.body,
                color: theme.colors.text.secondary,
                marginTop: 6,
              }}
            >
              The kitchen is still setting up. Check back soon.
            </Text>
          </Card>
        )}
      </ScrollView>

      {/* ---- Floating cart CTA ---- */}
      {cartFloater}

      {/* ---- Quick cart icon in top-right ---- */}
      <Link
        href="/checkout"
        asChild
      >
        <Pressable
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            backgroundColor: theme.colors.secondary,
            width: 44,
            height: 44,
            borderRadius: 999,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ShoppingBag color={theme.colors.text.inverse} size={20} />
          {itemCount > 0 && (
            <View
              style={{
                position: 'absolute',
                top: -4,
                right: -4,
                backgroundColor: theme.colors.accent,
                borderRadius: 999,
                paddingHorizontal: 6,
                paddingVertical: 2,
                minWidth: 20,
                alignItems: 'center',
              }}
            >
              <Text
                style={{
                  color: theme.colors.text.inverse,
                  fontSize: 11,
                  fontWeight: '700',
                }}
              >
                {itemCount}
              </Text>
            </View>
          )}
        </Pressable>
      </Link>
    </SafeAreaView>
  )
}
