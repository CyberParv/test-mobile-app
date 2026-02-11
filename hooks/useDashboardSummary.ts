import { useCallback, useEffect, useMemo, useState } from 'react'
import { api } from '@/lib/api'

export type DashboardSummary = {
  steps: number
  activeCalories?: number
  totalCalories?: number
  distanceMeters?: number
  workoutMinutes?: number
}

export const useDashboardSummary = (date?: string) => {
  const [data, setData] = useState<DashboardSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  const fetchSummary = useCallback(async () => {
    try {
      setError(null)
      const res = await api.get('/api/dashboard/summary', { params: { date } })
      setData(res.data)
    } catch (e: any) {
      setError(e?.message || 'Failed to load summary')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [date])

  useEffect(() => {
    fetchSummary()
  }, [fetchSummary])

  const onRefresh = useCallback(() => {
    setRefreshing(true)
    fetchSummary()
  }, [fetchSummary])

  const caloriesTotal = useMemo(() => {
    if (!data) return 0
    return data.totalCalories ?? data.activeCalories ?? 0
  }, [data])

  return { data, loading, error, refreshing, onRefresh, caloriesTotal }
}
