import { View, Text, FlatList, Pressable } from 'react-native'
import { useCallback, useEffect, useState } from 'react'
import { Spinner } from '@/components/ui/Spinner'
import { Card } from '@/components/ui/Card'
import { api } from '@/lib/api'

export default function DeviceSyncScreen() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDevices = useCallback(async () => {
    try {
      setError(null)
      const res = await api.get('/api/device/connect')
      setData(res.data?.items ?? res.data ?? [])
    } catch (e: any) {
      setError(e?.message || 'Failed to load devices')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchDevices()
  }, [fetchDevices])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Spinner />
        <Text className="mt-4 text-gray-600">Loading devices…</Text>
      </View>
    )
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center bg-white p-6">
        <Text className="text-red-500">{error}</Text>
        <Pressable onPress={fetchDevices} className="mt-4 min-h-[48px] items-center justify-center">
          <Text className="text-blue-600">Retry</Text>
        </Pressable>
      </View>
    )
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item, idx) => item.id || String(idx)}
      contentContainerClassName="px-6 pb-6"
      ListEmptyComponent={<Text className="text-gray-600">No connected devices.</Text>}
      renderItem={({ item }) => (
        <Card className="mb-3 p-4">
          <Text className="text-base font-semibold text-gray-900">{item.deviceType}</Text>
          <Text className="mt-1 text-sm text-gray-500">Last sync: {item.lastSyncAt ?? 'Never'}</Text>
        </Card>
      )}
    />
  )
}
