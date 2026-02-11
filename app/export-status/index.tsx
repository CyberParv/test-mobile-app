import { View, Text, Pressable } from 'react-native'
import { useCallback, useEffect, useState } from 'react'
import { Spinner } from '@/components/ui/Spinner'
import { api } from '@/lib/api'

export default function ExportStatusScreen() {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchStatus = useCallback(async () => {
    try {
      setError(null)
      const res = await api.get('/api/export')
      setData(res.data)
    } catch (e: any) {
      setError(e?.message || 'Failed to load export status')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchStatus()
  }, [fetchStatus])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Spinner />
        <Text className="mt-4 text-gray-600">Checking export status…</Text>
      </View>
    )
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center bg-white p-6">
        <Text className="text-red-500">{error}</Text>
        <Pressable onPress={fetchStatus} className="mt-4 min-h-[48px] items-center justify-center">
          <Text className="text-blue-600">Retry</Text>
        </Pressable>
      </View>
    )
  }

  if (!data) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-gray-600">No export requested.</Text>
      </View>
    )
  }

  return (
    <View className="flex-1 items-center justify-center bg-white p-6">
      <Text className="text-lg font-semibold text-gray-900">Export Status</Text>
      <Text className="mt-2 text-gray-600">{data.status ?? 'pending'}</Text>
    </View>
  )
}
