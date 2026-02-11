import { useCallback, useState } from 'react'
import { View, Text, Pressable } from 'react-native'
import { useRouter } from 'expo-router'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Spinner } from '@/components/ui/Spinner'
import { api } from '@/lib/api'

export default function SignupScreen() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      await api.post('/api/auth/register', { email, password, name })
      router.replace('/(auth)/login')
    } catch (e: any) {
      setError(e?.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }, [email, name, password, router])

  const onLogin = useCallback(() => {
    router.push('/(auth)/login')
  }, [router])

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-semibold text-gray-900">Create account</Text>
      <Text className="mt-2 text-gray-600">Start tracking your fitness</Text>

      <View className="mt-6 space-y-4">
        <Input placeholder="Display name" value={name} onChangeText={setName} />
        <Input placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <Input placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
      </View>

      {error ? <Text className="mt-4 text-sm text-red-500">{error}</Text> : null}

      <View className="mt-6">
        <Button onPress={onSubmit} disabled={loading} className="min-h-[48px]">
          {loading ? <Spinner /> : <Text className="text-white">Sign Up</Text>}
        </Button>
      </View>

      <Pressable onPress={onLogin} className="mt-6 min-h-[48px] items-center justify-center">
        <Text className="text-blue-600">Back to login</Text>
      </Pressable>
    </View>
  )
}
