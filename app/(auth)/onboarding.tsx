import { useCallback, useState } from 'react'
import { View, Text, Pressable } from 'react-native'
import { useRouter } from 'expo-router'
import { Button } from '@/components/ui/Button'

const steps = [
  { title: 'Motion & Steps', desc: 'Allow motion access to sync your steps.' },
  { title: 'Health Data', desc: 'Connect HealthKit or Google Fit for richer data.' },
  { title: 'Notifications', desc: 'Get reminders for goals and workouts.' },
]

export default function OnboardingScreen() {
  const router = useRouter()
  const [index, setIndex] = useState(0)

  const onNext = useCallback(() => {
    if (index >= steps.length - 1) {
      router.replace('/(tabs)/dashboard')
    } else {
      setIndex(prev => prev + 1)
    }
  }, [index, router])

  const onSkip = useCallback(() => {
    router.replace('/(tabs)/dashboard')
  }, [router])

  return (
    <View className="flex-1 items-center justify-center bg-white p-6">
      <Text className="text-2xl font-semibold text-gray-900">{steps[index].title}</Text>
      <Text className="mt-3 text-center text-gray-600">{steps[index].desc}</Text>

      <View className="mt-8 w-full">
        <Button onPress={onNext} className="min-h-[48px]">
          <Text className="text-white">{index === steps.length - 1 ? 'Finish' : 'Continue'}</Text>
        </Button>
      </View>

      <Pressable onPress={onSkip} className="mt-4 min-h-[48px] items-center justify-center">
        <Text className="text-blue-600">Skip</Text>
      </Pressable>
    </View>
  )
}
