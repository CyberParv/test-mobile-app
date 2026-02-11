import { useCallback, useEffect, useState } from 'react'
import { api } from '@/lib/api'

export const useSettings = () => {
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchSettings = useCallback(async () => {
    try {
      setError(null)
      const res = await api.get('/api/settings')
      setData(res.data)
    } catch (e: any) {
      setError(e?.message || 'Failed to load settings')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchSettings()
  }, [fetchSettings])

  return { data, loading, error, refetch: fetchSettings }
}
