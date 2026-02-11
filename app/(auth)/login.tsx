import { useCallback, useState } from 'react'
import { View, Text, Pressable } from 'react-native'
import { useRouter } from 'expo-router'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Spinner } from '@/components/ui/Spinner'
import { useAuth } from '@/providers/AuthProvider'

export default function LoginScreen() {
  const router = useRouter()
  const { signIn, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const onSubmit = useCallback(async () => {
    try {
      setError(null)
      await signIn({ email, password })
      router.replace('/(tabs)/dashboard')
    } catch (e: any) {
      setError(e?.message || 'Login failed')
    }
  }, [email, password, router, signIn])

  const onSignup = useCallback(() => {
    router.push('/(auth)/signup')
  }, [router])

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-semibold text-gray-900">Welcome back</Text>
      <Text className="mt-2 text-gray-600">Log in to continue</Text>

      <View className="mt-6 space-y-4">
        <Input placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <Input placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      </View>

      {error ? <Text className="mt-4 text-sm text-red-500">{error}</Text> : null}

      <View className="mt-6">
        <Button onPress={onSubmit} disabled={loading} className="min-h-[48px]">
          {loading ? <Spinner /> : <Text className="text-white">Log In</Text>}
        </Button>
      </View>

      <Pressable onPress={onSignup} className="mt-6 min-h-[48px] items-center justify-center">
        <Text className="text-blue-600">Create an account</Text>
      </Pressable>
    </View>
  )
}
