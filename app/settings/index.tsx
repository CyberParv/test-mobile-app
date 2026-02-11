import { View, Text, ScrollView, Pressable } from 'react-native'
import { useCallback } from 'react'
import { useRouter } from 'expo-router'
import { Spinner } from '@/components/ui/Spinner'
import { Card } from '@/components/ui/Card'
import { useSettings } from '@/hooks/useSettings'

export default function SettingsScreen() {
  const router = useRouter()
  const { data, loading, error, refetch } = useSettings()

  const onDevices = useCallback(() => router.push('/device-sync'), [router])
  const onExport = useCallback(() => router.push('/export-status'), [router])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Spinner />
        <Text className="mt-4 text-gray-600">Loading settings…</Text>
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
        <Text className="text-gray-600">No settings found.</Text>
      </View>
    )
  }

  return (
    <ScrollView className="flex-1 bg-white" contentContainerClassName="p-6 space-y-4">
      <Card className="p-4">
        <Text className="text-base font-semibold text-gray-900">Units</Text>
        <Text className="mt-1 text-gray-600">{data.units ?? 'Metric'}</Text>
      </Card>
      <Card className="p-4">
        <Text className="text-base font-semibold text-gray-900">Daily Step Goal</Text>
        <Text className="mt-1 text-gray-600">{data.stepGoal ?? 10000}</Text>
      </Card>

      <Pressable onPress={onDevices} className="min-h-[48px] items-center justify-center rounded-xl border border-gray-200">
        <Text className="text-gray-900">Manage Devices</Text>
      </Pressable>
      <Pressable onPress={onExport} className="min-h-[48px] items-center justify-center rounded-xl border border-gray-200">
        <Text className="text-gray-900">Export Data</Text>
      </Pressable>
    </ScrollView>
  )
}
