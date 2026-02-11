import { View, Text, ScrollView, Pressable } from 'react-native'
import { useCallback } from 'react'
import { useRouter } from 'expo-router'
import { Card } from '@/components/ui/Card'
import { Spinner } from '@/components/ui/Spinner'
import { useAuth } from '@/providers/AuthProvider'
import { useProfile } from '@/hooks/useProfile'

export default function ProfileScreen() {
  const router = useRouter()
  const { user } = useAuth()
  const { data, loading, error } = useProfile(user?.id)

  const onEdit = useCallback(() => router.push('/profile/edit'), [router])
  const onSettings = useCallback(() => router.push('/settings'), [router])

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Spinner />
        <Text className="mt-4 text-gray-600">Loading profile…</Text>
      </View>
    )
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center bg-white p-6">
        <Text className="text-red-500">{error}</Text>
      </View>
    )
  }

  if (!data) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-gray-600">No profile data.</Text>
      </View>
    )
  }

  return (
    <ScrollView className="flex-1 bg-white" contentContainerClassName="p-6 space-y-4">
      <Card className="p-4">
        <Text className="text-lg font-semibold text-gray-900">{data.name || 'User'}</Text>
        <Text className="mt-1 text-sm text-gray-500">{data.email}</Text>
      </Card>

      <Pressable onPress={onEdit} className="min-h-[48px] items-center justify-center rounded-xl bg-blue-600">
        <Text className="text-white">Edit Profile</Text>
      </Pressable>

      <Pressable onPress={onSettings} className="min-h-[48px] items-center justify-center rounded-xl border border-gray-200">
        <Text className="text-gray-900">Settings</Text>
      </Pressable>
    </ScrollView>
  )
}
