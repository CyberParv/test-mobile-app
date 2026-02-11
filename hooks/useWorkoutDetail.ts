import { useCallback, useEffect, useState } from 'react'
import { api } from '@/lib/api'
import type { Workout } from './useWorkouts'

export const useWorkoutDetail = (id: string) => {
  const [data, setData] = useState<Workout | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDetail = useCallback(async () => {
    try {
      setError(null)
      const res = await api.get(`/api/workouts/${id}`)
      setData(res.data)
    } catch (e: any) {
      setError(e?.message || 'Failed to load workout')
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    if (id) fetchDetail()
  }, [fetchDetail, id])

  return { data, loading, error, refetch: fetchDetail }
}
