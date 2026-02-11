import { View, Text, FlatList, RefreshControl, Pressable } from 'react-native'
import { useCallback } from 'react'
import { Card } from '@/components/ui/Card'
import { Spinner } from '@/components/ui/Spinner'
import { useWorkouts } from '@/hooks/useWorkouts'
import { useRouter } from 'expo-router'
import { api } from '@/lib/api'

export default function HistoryScreen() {
  const router = useRouter()
  const { data, loading, error, refreshing, onRefresh, loadMore, hasMore } = useWorkouts()

  const onOpen = useCallback((id: string) => {
    router.push(`/workout/${id}`)
  }, [router])

  const onDelete = useCallback(async (id: string) => {
    await api.delete(`/api/workouts/${id}`)
    onRefresh()
  }, [onRefresh])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Spinner />
        <Text className="mt-4 text-gray-600">Loading history…</Text>
      </View>
    )
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center bg-white p-6">
        <Text className="text-red-500">{error}</Text>
        <Pressable onPress={onRefresh} className="mt-4 min-h-[48px] items-center justify-center">
          <Text className="text-blue-600">Retry</Text>
        </Pressable>
      </View>
    )
  }

  return (
    <FlatList
      data={data}
      keyExtractor={item => item.id}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      onEndReached={hasMore ? loadMore : undefined}
      onEndReachedThreshold={0.5}
      contentContainerClassName="px-6 pb-6"
      ListEmptyComponent={<Text className="text-gray-600">No workouts yet.</Text>}
      renderItem={({ item }) => (
        <Card className="mb-3 p-4">
          <Pressable onPress={() => onOpen(item.id)} className="min-h-[48px] justify-center">
            <Text className="text-base font-semibold text-gray-900">{item.type}</Text>
            <Text className="mt-1 text-sm text-gray-500">{new Date(item.startTime).toLocaleString()}</Text>
          </Pressable>
          <Pressable onPress={() => onDelete(item.id)} className="mt-3 min-h-[48px] items-center justify-center">
            <Text className="text-red-500">Delete</Text>
          </Pressable>
        </Card>
      )}
    />
  )
}
