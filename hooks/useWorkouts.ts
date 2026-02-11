import { useCallback, useEffect, useMemo, useState } from 'react'
import { api } from '@/lib/api'

export type Workout = {
  id: string
  type: string
  startTime: string
  durationSec?: number
  calories?: number
  notes?: string
}

export const useWorkouts = () => {
  const [data, setData] = useState<Workout[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const fetchPage = useCallback(async (nextPage: number, replace = false) => {
    try {
      setError(null)
      const res = await api.get('/api/workouts', { params: { page: nextPage, limit: 20 } })
      const items = res.data?.items ?? res.data ?? []
      setData(prev => (replace ? items : [...prev, ...items]))
      setHasMore(items.length >= 20)
      setPage(nextPage)
    } catch (e: any) {
      setError(e?.message || 'Failed to load workouts')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    fetchPage(1, true)
  }, [fetchPage])

  const onRefresh = useCallback(() => {
    setRefreshing(true)
    fetchPage(1, true)
  }, [fetchPage])

  const loadMore = useCallback(() => {
    if (loading || refreshing || !hasMore) return
    fetchPage(page + 1)
  }, [fetchPage, loading, refreshing, hasMore, page])

  const groupedCount = useMemo(() => data.length, [data])

  return { data, loading, error, refreshing, onRefresh, loadMore, hasMore, groupedCount }
}
