import { useCallback, useState, useEffect } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { useRouter } from 'expo-router'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Spinner } from '@/components/ui/Spinner'
import { api } from '@/lib/api'
import { useAuth } from '@/providers/AuthProvider'
import { useProfile } from '@/hooks/useProfile'

export default function EditProfileScreen() {
  const router = useRouter()
  const { user } = useAuth()
  const { data, loading, error } = useProfile(user?.id)
  const [name, setName] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  useEffect(() => {
    setName(data?.name || '')
    setAvatarUrl(data?.avatarUrl || '')
  }, [data])

  const onSave = useCallback(async () => {
    try {
      if (!user?.id) return
      setSaving(true)
      setSaveError(null)
      await api.patch(`/api/users/${user.id}/profile`, { name, avatarUrl })
      router.back()
    } catch (e: any) {
      setSaveError(e?.message || 'Failed to save')
    } finally {
      setSaving(false)
    }
  }, [avatarUrl, name, router, user?.id])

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

  return (
    <ScrollView className="flex-1 bg-white" contentContainerClassName="p-6 space-y-4">
      <Text className="text-2xl font-semibold text-gray-900">Edit Profile</Text>
      <Input placeholder="Name" value={name} onChangeText={setName} />
      <Input placeholder="Avatar URL" value={avatarUrl} onChangeText={setAvatarUrl} />
      {saveError ? <Text className="text-sm text-red-500">{saveError}</Text> : null}
      <Button onPress={onSave} disabled={saving} className="min-h-[48px]">
        {saving ? <Spinner /> : <Text className="text-white">Save</Text>}
      </Button>
    </ScrollView>
  )
}
