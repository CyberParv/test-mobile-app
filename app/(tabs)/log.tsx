import { View, Text, FlatList, RefreshControl } from 'react-native'
import { useCallback } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Spinner } from '@/components/ui/Spinner'
import { useWorkouts } from '@/hooks/useWorkouts'
import { useRouter } from 'expo-router'

export default function LogTabScreen() {
  const router = useRouter()
  const { data, loading, error, refreshing, onRefresh } = useWorkouts()

  const onNewWorkout = useCallback(() => {
    router.push('/workout/create')
  }, [router])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Spinner />
        <Text className="mt-4 text-gray-600">Loading…</Text>
      </View>
    )
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center bg-white p-6">
        <Text className="text-red-500">{error}</Text>
        <Button onPress={onRefresh} className="mt-4 min-h-[48px]">
          <Text className="text-white">Retry</Text>
        </Button>
      </View>
    )
  }

  return (
    <View className="flex-1 bg-white">
      <View className="p-6">
        <Button onPress={onNewWorkout} className="min-h-[48px]">
          <Text className="text-white">New Workout</Text>
        </Button>
      </View>

      <FlatList
        data={data}
        keyExtractor={item => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerClassName="px-6 pb-6"
        ListEmptyComponent={<Text className="text-gray-600">No recent workouts.</Text>}
        renderItem={({ item }) => (
          <Card className="mb-3 p-4">
            <Text className="text-base font-semibold text-gray-900">{item.type}</Text>
            <Text className="mt-1 text-sm text-gray-500">{new Date(item.startTime).toLocaleString()}</Text>
          </Card>
        )}
      />
    </View>
  )
}
