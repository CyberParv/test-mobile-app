import { useEffect } from 'react'
import { View, Text } from 'react-native'
import { useRouter } from 'expo-router'
import { useAuth } from '@/providers/AuthProvider'
import { Spinner } from '@/components/ui/Spinner'

export default function AuthLoading() {
  const router = useRouter()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading) {
      if (user) router.replace('/(tabs)/dashboard')
      else router.replace('/(auth)/login')
    }
  }, [loading, router, user])

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Spinner />
      <Text className="mt-4 text-base text-gray-600">Checking session…</Text>
    </View>
  )
}
