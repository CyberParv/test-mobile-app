import { View, Text, ScrollView, Pressable } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useCallback } from 'react'
import { Spinner } from '@/components/ui/Spinner'
import { Card } from '@/components/ui/Card'
import { api } from '@/lib/api'
import { useWorkoutDetail } from '@/hooks/useWorkoutDetail'

export default function WorkoutDetailScreen() {
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const { data, loading, error, refetch } = useWorkoutDetail(id || '')

  const onDelete = useCallback(async () => {
    if (!id) return
    await api.delete(`/api/workouts/${id}`)
    router.back()
  }, [id, router])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Spinner />
        <Text className="mt-4 text-gray-600">Loading workout…</Text>
      </View>
    )
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center bg-white p-6">
        <Text className="text-red-500">{error}</Text>
        <Pressable onPress={refetch} className="mt-4 min-h-[48px] items-center justify-center">
          <Text className="text-blue-600">Retry</Text>
        </Pressable>
      </View>
    )
  }

  if (!data) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-gray-600">Workout not found.</Text>
      </View>
    )
  }

  return (
    <ScrollView className="flex-1 bg-white" contentContainerClassName="p-6 space-y-4">
      <Card className="p-4">
        <Text className="text-lg font-semibold text-gray-900">{data.type}</Text>
        <Text className="mt-1 text-sm text-gray-500">{new Date(data.startTime).toLocaleString()}</Text>
        <Text className="mt-2 text-gray-700">Calories: {data.calories ?? 0}</Text>
        <Text className="mt-1 text-gray-700">Duration: {data.durationSec ?? 0}s</Text>
        {data.notes ? <Text className="mt-2 text-gray-600">Notes: {data.notes}</Text> : null}
      </Card>

      <Pressable onPress={onDelete} className="min-h-[48px] items-center justify-center rounded-xl border border-red-200">
        <Text className="text-red-500">Delete Workout</Text>
      </Pressable>
    </ScrollView>
  )
}
