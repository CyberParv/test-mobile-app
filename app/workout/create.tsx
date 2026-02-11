import { useCallback, useState } from 'react'
import { View, Text, ScrollView } from 'react-native'
import { useRouter } from 'expo-router'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Spinner } from '@/components/ui/Spinner'
import { api } from '@/lib/api'

export default function NewWorkoutScreen() {
  const router = useRouter()
  const [type, setType] = useState('Run')
  const [durationSec, setDurationSec] = useState('')
  const [calories, setCalories] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      await api.post('/api/workouts', {
        type,
        startTime: new Date().toISOString(),
        durationSec: durationSec ? Number(durationSec) : undefined,
        calories: calories ? Number(calories) : undefined,
        notes,
        source: 'manual',
      })
      router.back()
    } catch (e: any) {
      setError(e?.message || 'Failed to log workout')
    } finally {
      setLoading(false)
    }
  }, [calories, durationSec, notes, router, type])

  return (
    <ScrollView className="flex-1 bg-white" contentContainerClassName="p-6 space-y-4">
      <Text className="text-2xl font-semibold text-gray-900">New Workout</Text>
      <Input placeholder="Type (Run, Walk, Strength)" value={type} onChangeText={setType} />
      <Input placeholder="Duration (sec)" value={durationSec} onChangeText={setDurationSec} keyboardType="numeric" />
      <Input placeholder="Calories" value={calories} onChangeText={setCalories} keyboardType="numeric" />
      <Input placeholder="Notes" value={notes} onChangeText={setNotes} />

      {error ? <Text className="text-sm text-red-500">{error}</Text> : null}

      <Button onPress={onSubmit} disabled={loading} className="min-h-[48px]">
        {loading ? <Spinner /> : <Text className="text-white">Save Workout</Text>}
      </Button>
    </ScrollView>
  )
}
