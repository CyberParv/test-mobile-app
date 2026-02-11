import { View, Text, ScrollView, RefreshControl } from 'react-native'
import { useCallback } from 'react'
import { Card } from '@/components/ui/Card'
import { Spinner } from '@/components/ui/Spinner'
import { Button } from '@/components/ui/Button'
import { useDashboardSummary } from '@/hooks/useDashboardSummary'
import { useRouter } from 'expo-router'

export default function DashboardScreen() {
  const router = useRouter()
  const { data, loading, error, refreshing, onRefresh, caloriesTotal } = useDashboardSummary()

  const onLogWorkout = useCallback(() => {
    router.push('/workout/create')
  }, [router])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Spinner />
        <Text className="mt-4 text-gray-600">Loading dashboard…</Text>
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

  if (!data) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-gray-600">No summary available.</Text>
      </View>
    )
  }

  return (
    <ScrollView
      className="flex-1 bg-white"
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View className="p-6 space-y-4">
        <Card className="p-4">
          <Text className="text-sm text-gray-500">Today’s Steps</Text>
          <Text className="mt-2 text-3xl font-semibold text-gray-900">{data.steps}</Text>
        </Card>
        <Card className="p-4">
          <Text className="text-sm text-gray-500">Calories</Text>
          <Text className="mt-2 text-3xl font-semibold text-gray-900">{caloriesTotal}</Text>
        </Card>
        <Card className="p-4">
          <Text className="text-sm text-gray-500">Workout Minutes</Text>
          <Text className="mt-2 text-3xl font-semibold text-gray-900">{data.workoutMinutes ?? 0}</Text>
        </Card>
        <Button onPress={onLogWorkout} className="min-h-[48px]">
          <Text className="text-white">Log Workout</Text>
        </Button>
      </View>
    </ScrollView>
  )
}
